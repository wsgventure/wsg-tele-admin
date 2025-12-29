"use client";

import { Card, CardHeader, Grid, Typography } from "@mui/material";
import Link from "next/link";
import NAV_LINKS from "@/constants/navlinks";
import { useState } from "react";

interface Values {
  totalusers: number;
}

export default function DashboardHome() {
  // const data = await getData();
  const [values, setValues] = useState<Values>({
    totalusers: 1400,
  });

  return (
    <>
      <Grid container spacing={2}>
        {[
          {
            label: "Total Users",
            value: values.totalusers,
            link: NAV_LINKS.USERS,
          },

          {
            label: "Total Memberships",
            value: values.totalusers,
            link: NAV_LINKS.MEMBERSHIPS,
          },
          {
            label: "Total Coupons",
            value: values.totalusers,
            link: NAV_LINKS.USERS,
          },
        ].map((item, index) => (
          <Grid item xs={12} md={6} lg={4} key={index}>
            <Card>
              <CardHeader
                title={
                  <Typography variant="h5" gutterBottom fontWeight="bold">
                    {item.label}
                  </Typography>
                }
                subheader={
                  <Typography fontWeight="bold" variant="h3">
                    {item.value}
                  </Typography>
                }
                action={
                  <Link href={item.link}>
                    <Typography variant="subtitle2" color="blueviolet">
                      View All
                    </Typography>
                  </Link>
                }
              />
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
