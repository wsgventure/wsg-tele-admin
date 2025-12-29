import {
  Avatar,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
} from "@mui/material";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { AppProvider } from "@toolpad/core/AppProvider";
import { darkTheme, lightTheme } from "@/static/theme";

export default function NotFound() {
  return (
    <AppProvider
      theme={{
        light: lightTheme,
        dark: darkTheme,
      }}
      branding={{
        title: "Wealth SaGa",
        logo: <Avatar src="/logo.jpg" variant="circular" />,
      }}
    >
      <DashboardLayout hideNavigation>
        <Card variant="outlined" sx={{ maxWidth: 500, mx: "auto", mt: 2 }}>
          <CardHeader
            title="404 – Page Not Found"
            titleTypographyProps={{ variant: "h5", fontWeight: "bold" }}
          />
          <CardContent>
            Oops! The page {"you're"} looking for {"doesn't"} exist.
          </CardContent>
          <CardActions>
            <Button href="/" variant="contained" fullWidth size="large">
              Go Back to Homepage
            </Button>
          </CardActions>
        </Card>
      </DashboardLayout>
    </AppProvider>
  );
}
