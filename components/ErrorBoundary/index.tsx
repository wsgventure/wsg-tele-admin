"use client";

import { Button, Container, Typography } from "@mui/material";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

interface Props {
  children: React.ReactNode;
}

const ErrorBoundary: React.FC<Props> = ({ children }) => {
  const [hasError, setHasError] = useState(false);
  const pathname = usePathname();

  const handleError = (error: Error) => {
    console.error(error);
    setHasError(true);
  };

  useEffect(() => {
    const handleGlobalError = (event: ErrorEvent) => {
      handleError(event.error);
    };

    window.addEventListener("error", handleGlobalError);

    return () => {
      window.removeEventListener("error", handleGlobalError);
    };
  }, []);

  useEffect(() => {
    // Reset error state on route change
    setHasError(false);
  }, [pathname]); // Trigger effect on URL change

  if (hasError) {
    return (
      <Container maxWidth="xl" sx={{ textAlign: "center" }}>
        <Typography variant="h5" gutterBottom fontWeight="bold">
          {"Oops! An unexpected error has occurred. We're on it!"}
        </Typography>
        <Link href={"/"}>
          <Button variant="contained">Try again?</Button>
        </Link>
      </Container>
    );
  }

  return <>{children}</>;
};

export default ErrorBoundary;
