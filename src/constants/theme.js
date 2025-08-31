export const theme = {
  colors: {
    primary: '#00D4AA',
    primaryDark: '#00B894',
    secondary: '#FF6B6B',
    accent: '#4ECDC4',
    
    // Neutrals
    background: '#FFFFFF',
    surface: '#F8F9FA',
    surfaceLight: '#FAFBFC',
    
    // Text
    textPrimary: '#2D3436',
    textSecondary: '#636E72',
    textLight: '#B2BEC3',
    
    // Status colors
    success: '#00D4AA',
    warning: '#FDCB6E',
    error: '#E17055',
    info: '#74B9FF',
    
    // Crypto colors
    bitcoin: '#F7931A',
    ethereum: '#627EEA',
    usdc: '#2775CA',
    
    // UI elements
    border: '#E2E8F0',
    borderLight: '#F1F5F9',
    shadow: 'rgba(0, 0, 0, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.5)',
    
    // Gradients
    primaryGradient: ['#00D4AA', '#00B894'],
    surfaceGradient: ['#FFFFFF', '#F8F9FA'],
    cardGradient: ['rgba(255, 255, 255, 0.9)', 'rgba(248, 249, 250, 0.9)']
  },
  
  fonts: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    light: 'System'
  },
  
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40
  },
  
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 999
  },
  
  elevation: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 6,
    }
  },
  
  layout: {
    screenPadding: 16,
    cardPadding: 16,
    buttonHeight: 48,
    inputHeight: 56,
    headerHeight: 60
  }
};