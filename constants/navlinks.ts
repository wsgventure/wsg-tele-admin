const NAV_LINKS = {
  SIGNIN: "/auth/signin",
  DASHBOARD: "/dashboard",
  DASHBOARDHOME: "/dashboard/home",
  HELPCENTER: "https://help.wealthsaga.org/",
  SOCIALS: {
    FACEBOOK: "https://www.facebook.com/wealthsaga/",
    INSTAGRAM: "https://www.instagram.com/wealthsagaofficial/",
    LINKEDIN: "https://in.linkedin.com/in/wealthsaga",
    TWITTER: "https://x.com/wealthsaga1",
    WHATSAPP: "https://api.whatsapp.com/send?phone=919707531979",
    YOUTUBE: "https://www.youtube.com/@wealthsagaofficial",
  },
  PAYMENTS: "/dashboard/payments",
  MEMBERSHIPS: "/dashboard/memberships",
  ADDNEWMEMBERSHIP: "/dashboard/memberships/new",
  USERS: "/dashboard/users",
  USERDETAILS: (userId: any) => `/dashboard/users/${userId}`,
};

export default NAV_LINKS;
