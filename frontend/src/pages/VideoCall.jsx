import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSocket } from '../context/SocketContext';
import useAuthStore from '../store/authStore';

const ICE_SERVERS = {
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
};

export default function VideoCall() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [isCalling, setIsCalling] = useState(false);
  const [isReceivingCall, setIsReceivingCall] = useState(false);
  const [callAccepted, setCallAccepted] = useState(false);
  const [micEnabled, setMicEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [callerName, setCallerName] = useState('');

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const pendingOfferRef = useRef(null);
  const socket = useSocket();
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    if (localStream && localVideoRef.current) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    if (remoteStream && remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

  const startCall = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setLocalStream(stream);

      const peerConnection = new RTCPeerConnection(ICE_SERVERS);
      peerConnectionRef.current = peerConnection;

      stream.getTracks().forEach(track => peerConnection.addTrack(track, stream));

      peerConnection.ontrack = (event) => {
        setRemoteStream(event.streams[0]);
      };

      peerConnection.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit('ice-candidate', { sessionId, candidate: event.candidate, userId: user._id });
        }
      };

      const offer = await peerConnection.createOffer();
      await peerConnection.setLocalDescription(offer);

      socket.emit('call-user', { sessionId, offer, callerId: user._id, callerName: user.name });
      setIsCalling(true);
    } catch (error) {
      console.error('Error starting call:', error);
      alert('Failed to access camera/microphone. Please allow permissions.');
    }
  };

  const handleIncomingCall = async ({ offer, callerName }) => {
    console.log('Incoming call from:', callerName);
    setIsReceivingCall(true);
    setCallerName(callerName || 'Someone');
    pendingOfferRef.current = offer;
  };

  const acceptCall = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setLocalStream(stream);

      const peerConnection = new RTCPeerConnection(ICE_SERVERS);
      peerConnectionRef.current = peerConnection;

      stream.getTracks().forEach(track => peerConnection.addTrack(track, stream));

      peerConnection.ontrack = (event) => {
        setRemoteStream(event.streams[0]);
      };

      peerConnection.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit('ice-candidate', { sessionId, candidate: event.candidate, userId: user._id });
        }
      };

      await peerConnection.setRemoteDescription(new RTCSessionDescription(pendingOfferRef.current));
      const answer = await peerConnection.createAnswer();
      await peerConnection.setLocalDescription(answer);

      socket.emit('answer-call', { sessionId, answer, userId: user._id });
      setCallAccepted(true);
      setIsReceivingCall(false);
    } catch (error) {
      console.error('Error accepting call:', error);
      alert('Failed to access camera/microphone. Please allow permissions.');
    }
  };

  const rejectCall = () => {
    socket.emit('end-call', { sessionId, userId: user._id });
    setIsReceivingCall(false);
    pendingOfferRef.current = null;
  };

  const handleCallAccepted = async ({ answer }) => {
    if (peerConnectionRef.current) {
      await peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(answer));
      setCallAccepted(true);
      setIsCalling(false);
    }
  };

  const handleReceiveIceCandidate = async ({ candidate }) => {
    if (peerConnectionRef.current && peerConnectionRef.current.remoteDescription) {
      try {
        await peerConnectionRef.current.addIceCandidate(new RTCIceCandidate(candidate));
      } catch (error) {
        console.error('Error adding ICE candidate:', error);
      }
    }
  };

  const handleCallEnded = () => {
    console.log('Call ended by other user');
    cleanup();
    navigate('/sessions');
  };

  const endCall = () => {
    console.log('Ending call...');
    socket.emit('end-call', { sessionId, userId: user._id });
    cleanup();
    navigate('/sessions');
  };

  const toggleMic = () => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !micEnabled;
        setMicEnabled(!micEnabled);
      }
    }
  };

  const toggleCamera = () => {
    if (localStream) {
      const videoTrack = localStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !cameraEnabled;
        setCameraEnabled(!cameraEnabled);
      }
    }
  };

  const cleanup = () => {
    console.log('Cleaning up video call resources...');
    
    // Stop all local stream tracks
    if (localStream) {
      localStream.getTracks().forEach(track => {
        console.log('Stopping track:', track.kind);
        track.stop();
      });
    }
    
    // Stop all remote stream tracks
    if (remoteStream) {
      remoteStream.getTracks().forEach(track => {
        track.stop();
      });
    }
    
    // Close peer connection
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }
    
    // Clear video elements
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null;
    }
    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = null;
    }
    
    // Reset state
    setLocalStream(null);
    setRemoteStream(null);
    setCallAccepted(false);
    setIsCalling(false);
    setIsReceivingCall(false);
    pendingOfferRef.current = null;
  };

  useEffect(() => {
    if (socket && sessionId && user) {
      socket.emit('join-session', { sessionId, userId: user._id });

      socket.on('incoming-call', handleIncomingCall);
      socket.on('call-accepted', handleCallAccepted);
      socket.on('receive-ice-candidate', handleReceiveIceCandidate);
      socket.on('call-ended', handleCallEnded);

      return () => {
        socket.off('incoming-call');
        socket.off('call-accepted');
        socket.off('receive-ice-candidate');
        socket.off('call-ended');
      };
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [socket, sessionId, user]);

  useEffect(() => {
    return () => {
      cleanup();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 bg-black">
      {/* Remote Video - Full Screen */}
      <div className="relative w-full h-full">
        {remoteStream ? (
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-900">
            <div className="text-center text-white">
              <div className="text-6xl mb-4">👤</div>
              <p className="text-xl">Waiting for other user...</p>
            </div>
          </div>
        )}
        
        {/* Local Video - Picture in Picture */}
        {localStream && (
          <div className="absolute top-4 right-4 w-64 h-48 bg-gray-900 rounded-lg shadow-2xl overflow-hidden border-2 border-white">
            <video
              ref={localVideoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
              You
            </div>
          </div>
        )}

        {/* Incoming Call Notification - Center */}
        {isReceivingCall && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-80">
            <div className="bg-white rounded-2xl p-8 text-center shadow-2xl max-w-md">
              <div className="text-6xl mb-4">📞</div>
              <h2 className="text-2xl font-bold mb-2">Incoming Call</h2>
              <p className="text-gray-600 mb-6">{callerName} is calling...</p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={acceptCall}
                  className="bg-green-600 text-white px-8 py-3 rounded-full hover:bg-green-700 shadow-lg transition flex items-center gap-2"
                >
                  <span className="text-2xl">✅</span> Accept
                </button>
                <button
                  onClick={rejectCall}
                  className="bg-red-600 text-white px-8 py-3 rounded-full hover:bg-red-700 shadow-lg transition flex items-center gap-2"
                >
                  <span className="text-2xl">❌</span> Reject
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Control Buttons - Bottom Center */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
          {!callAccepted && !isCalling && !isReceivingCall && (
            <button
              onClick={startCall}
              className="bg-green-600 text-white px-8 py-4 rounded-full hover:bg-green-700 shadow-lg transition flex items-center gap-2"
            >
              <span className="text-2xl">📞</span> Start Call
            </button>
          )}

          {isCalling && (
            <div className="flex gap-4">
              <div className="bg-blue-600 text-white px-8 py-4 rounded-full shadow-lg flex items-center gap-2">
                <span className="animate-pulse">📞</span> Calling...
              </div>
              <button
                onClick={endCall}
                className="bg-red-600 text-white px-6 py-4 rounded-full hover:bg-red-700 shadow-lg transition"
              >
                Cancel
              </button>
            </div>
          )}

          {callAccepted && (
            <div className="flex gap-4">
              <button
                onClick={toggleMic}
                className={`${
                  micEnabled ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
                } text-white p-4 rounded-full shadow-lg transition text-2xl`}
                title={micEnabled ? 'Mute' : 'Unmute'}
              >
                {micEnabled ? '🎤' : '🔇'}
              </button>

              <button
                onClick={toggleCamera}
                className={`${
                  cameraEnabled ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
                } text-white p-4 rounded-full shadow-lg transition text-2xl`}
                title={cameraEnabled ? 'Turn off camera' : 'Turn on camera'}
              >
                {cameraEnabled ? '📹' : '📷'}
              </button>

              <button
                onClick={endCall}
                className="bg-red-600 text-white px-6 py-4 rounded-full hover:bg-red-700 shadow-lg transition flex items-center gap-2"
                title="End call"
              >
                <span className="text-2xl">📞</span> End Call
              </button>
            </div>
          )}
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate('/sessions')}
          className="absolute top-4 left-4 bg-gray-800 bg-opacity-50 text-white px-4 py-2 rounded-lg hover:bg-opacity-70 transition"
        >
          ← Back
        </button>
      </div>
    </div>
  );
}