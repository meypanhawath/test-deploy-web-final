import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { portfolioAPI } from '../services/portfolioAPI';

const PortfolioContext = createContext();

// Initial state
const initialState = {
  portfolioData: null,
  styles: {
    fontFamily: 'inter',
    colors: {
      primary: 'blue-600',
      secondary: 'gray-700', 
      accent: 'red-500',
    },
    layout: 'centered',
  },
  isLoading: false,
  isEditing: true,
  currentTemplate: 'modern',
  error: null,
};

// Reducer for state management
function portfolioReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_PORTFOLIO_DATA':
      return { ...state, portfolioData: action.payload, error: null };
    
    case 'UPDATE_SECTION':
      return {
        ...state,
        portfolioData: {
          ...state.portfolioData,
          [action.payload.section]: action.payload.data,
        },
      };
    
    case 'UPDATE_STYLES':
      return {
        ...state,
        styles: { ...state.styles, ...action.payload },
      };
    
    case 'SET_EDITING':
      return { ...state, isEditing: action.payload };
    
    case 'SET_TEMPLATE':
      return { ...state, currentTemplate: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    
    default:
      return state;
  }
}

export function PortfolioProvider({ children }) {
  const [state, dispatch] = useReducer(portfolioReducer, initialState);

  // Load portfolio data on mount
  useEffect(() => {
    loadPortfolioData();
  }, []);

  const loadPortfolioData = async () => {
    try {
      console.log('🔄 Loading portfolio data...');
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const response = await portfolioAPI.getPortfolio();
      console.log('📡 API Response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Portfolio data loaded:', data);
        dispatch({ type: 'SET_PORTFOLIO_DATA', payload: data.data });
      } else {
        console.error('❌ Failed to load portfolio data. Status:', response.status);
        const errorText = await response.text();
        console.error('❌ Error response:', errorText);
        dispatch({ 
          type: 'SET_ERROR', 
          payload: `API Error: ${response.status} - ${errorText || 'Unknown error'}` 
        });
      }
    } catch (error) {
      console.error('❌ Error loading portfolio:', error);
      dispatch({ 
        type: 'SET_ERROR', 
        payload: `Network Error: ${error.message}` 
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Generic function to update any section
  const updateSection = async (section, id, data, operation = 'update') => {
    try {
      let response;
      
      switch (operation) {
        case 'create':
          response = await portfolioAPI[`create${section}`](data);
          break;
        case 'update':
          response = await portfolioAPI[`update${section}`](id, data);
          break;
        case 'delete':
          response = await portfolioAPI[`delete${section}`](id);
          break;
        default:
          throw new Error('Invalid operation');
      }

      if (response.ok) {
        // Reload the entire portfolio to get fresh data
        await loadPortfolioData();
        return true;
      } else {
        console.error(`Failed to ${operation} ${section}`);
        return false;
      }
    } catch (error) {
      console.error(`Error ${operation} ${section}:`, error);
      return false;
    }
  };

  // ✅ ADD ALL THE MISSING FUNCTIONS:

  // Education functions
  const updateEducation = (id, data) => updateSection('Education', id, data, 'update');
  const createEducation = (data) => updateSection('Education', null, data, 'create');
  const deleteEducation = (id) => updateSection('Education', id, null, 'delete');

  // Jobs functions
  const updateJob = (id, data) => updateSection('Job', id, data, 'update');
  const createJob = (data) => updateSection('Job', null, data, 'create');
  const deleteJob = (id) => updateSection('Job', id, null, 'delete');

  // Skills functions
  const updateSkill = (id, data) => updateSection('Skill', id, data, 'update');
  const createSkill = (data) => updateSection('Skill', null, data, 'create');
  const deleteSkill = (id) => updateSection('Skill', id, null, 'delete');

  // Projects functions
  const updateProject = (id, data) => updateSection('Project', id, data, 'update');
  const createProject = (data) => updateSection('Project', null, data, 'create');
  const deleteProject = (id) => updateSection('Project', id, null, 'delete');

  // Social accounts functions
  const updateSocialAccount = (id, data) => updateSection('SocialAccount', id, data, 'update');
  const createSocialAccount = (data) => updateSection('SocialAccount', null, data, 'create');
  const deleteSocialAccount = (id) => updateSection('SocialAccount', id, null, 'delete');

  // User functions
  const updateUser = (id, data) => {
    // User might need special handling since it's not in the same pattern
    return portfolioAPI.updateUser(id, data).then(async (response) => {
      if (response.ok) {
        await loadPortfolioData();
        return true;
      }
      return false;
    });
  };

  const updateStyles = (newStyles) => {
    dispatch({ type: 'UPDATE_STYLES', payload: newStyles });
    // Save to localStorage for persistence
    localStorage.setItem('portfolioStyles', JSON.stringify(newStyles));
  };

  const setIsEditing = (editing) => {
    dispatch({ type: 'SET_EDITING', payload: editing });
  };

  const setCurrentTemplate = (template) => {
    dispatch({ type: 'SET_TEMPLATE', payload: template });
  };

  // Load styles from localStorage on mount
  useEffect(() => {
    const savedStyles = localStorage.getItem('portfolioStyles');
    if (savedStyles) {
      dispatch({ type: 'UPDATE_STYLES', payload: JSON.parse(savedStyles) });
    }
  }, []);

  // ✅ MAKE SURE ALL FUNCTIONS ARE EXPOSED IN THE VALUE OBJECT:
  const value = {
    ...state,
    loadPortfolioData,
    
    // Education
    updateEducation,
    createEducation,
    deleteEducation,
    
    // Jobs
    updateJob,
    createJob,
    deleteJob,
    
    // Skills
    updateSkill,
    createSkill,
    deleteSkill,
    
    // Projects
    updateProject,
    createProject,
    deleteProject,
    
    // Social accounts
    updateSocialAccount,
    createSocialAccount,
    deleteSocialAccount,
    
    // User
    updateUser,
    
    // Styles and settings
    updateStyles,
    setIsEditing,
    setCurrentTemplate,
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};