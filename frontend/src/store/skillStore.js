import { create } from 'zustand';
import { skillAPI } from '../services/api';

const useSkillStore = create((set, get) => ({
  skills: [],
  loading: false,
  filters: { category: '', level: '', search: '' },
  
  fetchSkills: async () => {
    set({ loading: true });
    try {
      const response = await skillAPI.getAll(get().filters);
      const skills = response.data.data || response.data;
      set({ skills, loading: false });
    } catch (error) {
      console.error('Failed to fetch skills:', error);
      set({ loading: false });
    }
  },
  
  setFilters: (filters) => {
    set({ filters: { ...get().filters, ...filters } });
    get().fetchSkills();
  },
  
  addSkill: async (skillData) => {
    try {
      await skillAPI.create(skillData);
      get().fetchSkills();
    } catch (error) {
      console.error('Failed to add skill:', error);
      throw error;
    }
  },
  
  updateSkill: async (id, skillData) => {
    try {
      await skillAPI.update(id, skillData);
      get().fetchSkills();
    } catch (error) {
      console.error('Failed to update skill:', error);
      throw error;
    }
  },
  
  deleteSkill: async (id) => {
    try {
      await skillAPI.delete(id);
      get().fetchSkills();
    } catch (error) {
      console.error('Failed to delete skill:', error);
      throw error;
    }
  },
}));

export default useSkillStore;
