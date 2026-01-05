import { type Navigation } from "@toolpad/core/AppProvider";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import ListOutlinedIcon from "@mui/icons-material/ListOutlined";
import CardMembershipOutlinedIcon from "@mui/icons-material/CardMembershipOutlined";
import DashboardCustomizeOutlinedIcon from "@mui/icons-material/DashboardCustomizeOutlined";
import AddCardOutlinedIcon from "@mui/icons-material/AddCardOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import SubscriptionsOutlinedIcon from "@mui/icons-material/SubscriptionsOutlined";

export const NAVIGATION: Navigation = [
  {
    kind: "header",
    title: "Main items",
  },
  {
    segment: "dashboard/home",
    title: "Dashboard",
    icon: <DashboardCustomizeOutlinedIcon />,
  },
  {
    segment: "dashboard/payments",
    title: "Payments",
    icon: <PaymentsOutlinedIcon />,
    children: [
      {
        segment: "/",
        title: "List",
        icon: <ListOutlinedIcon />,
      },
    ],
  },
  {
    segment: "dashboard/subscriptions",
    title: "Subscriptions",
    icon: <SubscriptionsOutlinedIcon />,
    children: [
      {
        segment: "/",
        title: "List",
        icon: <ListOutlinedIcon />,
      },
      {
        segment: "/daily-active-subscribers",
        title: "Daily Active Subscribers",
        icon: <ListOutlinedIcon />,
      },
    ],
  },
  {
    segment: "dashboard/users",
    title: "Users",
    icon: <PeopleAltOutlinedIcon />,
    children: [
      {
        segment: "/",
        title: "List",
        icon: <ListOutlinedIcon />,
      },
    ],
  },

  {
    segment: "dashboard/memberships",
    title: "Memberships",
    icon: <CardMembershipOutlinedIcon />,
    children: [
      {
        segment: "/",
        title: "List",
        icon: <ListOutlinedIcon />,
      },
      {
        segment: "new",
        title: "Add New",
        icon: <AddCardOutlinedIcon />,
      },
    ],
  },
];
