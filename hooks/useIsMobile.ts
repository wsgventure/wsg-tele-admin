"use client";

import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';

/**
 * Custom hook to determine if the screen size is mobile.
 * @returns {boolean} - Returns true if the screen size is mobile, otherwise false.
 */
function useIsMobile(): boolean {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // Adjust the breakpoint as needed
  return isMobile;
};

export default useIsMobile;
