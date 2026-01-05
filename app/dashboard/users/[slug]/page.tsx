"use client";

import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import PendingOutlinedIcon from "@mui/icons-material/PendingOutlined";
import useIsMobile from "@/hooks/useIsMobile";
import NotificationAddOutlinedIcon from "@mui/icons-material/NotificationAddOutlined";
import { useUserDetailsByIdQuery } from "@/lib/store/slices/apiSlice";
import { UserState, Subscription } from "@/lib/store/slices/types";
import Link from "next/link";
import NAV_LINKS from "@/constants/navlinks";
import PaymentsOverview from "./payments";
import InsertLinkOutlinedIcon from "@mui/icons-material/InsertLinkOutlined";
import moment from "moment";
import CONSTANTS from "@/constants/constant";

function UserProfilePage({ params }: { params: { slug: string } }) {
  const { data, isLoading } = useUserDetailsByIdQuery({ id: params.slug });
  const [values, setValues] = useState<{
    user: UserState | null;
    subscription: Subscription | null;
    payments: [];
    queries: [];
  }>({
    user: null,
    subscription: null,
    payments: [],
    queries: [],
  });
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isLoading && data.success) {
      setValues(data.data);
    }
  }, [isLoading, data]);

  if (isLoading) return null;
  return (
    <Stack spacing={1}>
      <Card elevation={0} square>
        <CardHeader
          style={{ display: isMobile ? "block" : "flex" }}
          avatar={
            <Avatar
              src={values.user?.avatarUrl || ""}
              variant="circular"
              sx={{ height: 120, width: 120 }}
            />
          }
          title={
            <Badge
              badgeContent={
                values.user?.isVerified ? (
                  <VerifiedOutlinedIcon fontSize="small" color="success" />
                ) : (
                  <PendingOutlinedIcon fontSize="small" color="warning" />
                )
              }
            >
              <Typography
                variant="h5"
                fontWeight="bold"
                textTransform="capitalize"
              >
                {values.user?.firstName} {values.user?.lastName}
              </Typography>
            </Badge>
          }
          subheader={
            <Typography variant="subtitle2">{values.user?.email}</Typography>
          }
          // action={
          //   <Stack spacing={2} mt={isMobile ? 2 : 0}>
          //     <Button
          //       variant="contained"
          //       color="info"
          //       size="small"
          //       startIcon={<NotificationAddOutlinedIcon />}
          //     >
          //       Notify
          //     </Button>

          //     <Button
          //       variant="contained"
          //       color="error"
          //       size="small"
          //       startIcon={<NotificationAddOutlinedIcon />}
          //     >
          //       Block
          //     </Button>
          //   </Stack>
          // }
        />
      </Card>

      <Card elevation={0} square>
        <CardHeader
          title={
            <Typography variant="body1" fontWeight="bold">
              Basic Details
            </Typography>
          }
        />
        <Divider />
        <CardContent>
          <Grid container spacing={{ xs: 2, md: 4 }}>
            {[
              { label: "firstName", text: values.user?.firstName },
              { label: "lastName", text: values.user?.lastName },
              { label: "email", text: values.user?.email },
              { label: "mobileNumber", text: values.user?.mobileNumber },
              { label: "KYC Status", text: values.user?.kycStatus },
              {
                label: "addressLine1",
                text: values.user?.address.addressLine1,
              },
              {
                label: "addressLine2",
                text: values.user?.address.addressLine2,
              },
              { label: "city", text: values.user?.address.city },
              { label: "state", text: values.user?.address.state },
              { label: "country", text: values.user?.address.country },
              {
                label: "postalCode",
                text: values.user?.address.postalCode,
              },
            ].map((_, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                <Typography
                  gutterBottom
                  variant="caption"
                  textTransform={"capitalize"}
                  color={"GrayText"}
                >
                  {_.label}
                </Typography>
                <Typography variant="subtitle1">{_?.text || "---"}</Typography>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Card elevation={0} square>
        <CardHeader
          title={
            <Typography variant="body1" fontWeight="bold">
              Subscription Details
            </Typography>
          }
          action={
            !values.subscription ? (
              <Typography variant="caption" color="orange">
                No Active Subscriptions
              </Typography>
            ) : null
          }
        />
        <CardContent>
          <Grid container spacing={{ xs: 2, md: 4 }}>
            {[
              { label: "item", value: values.subscription?.item },
              { label: "itemType", value: values.subscription?.itemType },
              { label: "status", value: values.subscription?.status },
              {
                label: "startDate",
                value:
                  values.subscription?.startDate &&
                  moment(values.subscription.startDate).format(
                    CONSTANTS.TZFORMAT
                  ),
              },
              {
                label: "endDate",
                value:
                  values.subscription?.endDate &&
                  moment(values.subscription.endDate).format(
                    CONSTANTS.TZFORMAT
                  ),
              },
              { label: "payment", value: values.subscription?.payment },
              {
                label: "credits",
                value: JSON.stringify(values.subscription?.credits),
              },
            ].map((_: any, index: number) => {
              if (_.value && typeof _.value === "object") {
                let href = "";
                if (_.label === "item" && _.value) {
                  href = `${NAV_LINKS.MEMBERSHIPS}?search=${_.value._id}`;
                }
                if (_.label === "payment" && _.value) {
                  href = `${NAV_LINKS.PAYMENTS}?search=${_.value._id}`;
                }
                return (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                    <Typography
                      gutterBottom
                      variant="caption"
                      textTransform={"capitalize"}
                      color={"GrayText"}
                    >
                      {_.label}
                    </Typography>

                    <Box>
                      <Link href={href}>
                        <Chip
                          icon={<InsertLinkOutlinedIcon />}
                          label={_?.value?.name}
                          variant="filled"
                          size="small"
                          clickable
                          color="primary"
                        />
                      </Link>
                    </Box>
                  </Grid>
                );
              } else {
                return (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                    <Typography
                      gutterBottom
                      variant="caption"
                      textTransform={"capitalize"}
                      color={"GrayText"}
                    >
                      {_.label}
                    </Typography>
                    <Typography variant="subtitle1">
                      {_?.value || "---"}
                    </Typography>
                  </Grid>
                );
              }
            })}
          </Grid>
        </CardContent>
      </Card>

      <Card elevation={0} square>
        <CardHeader
          title={
            <Typography variant="body1" fontWeight="bold">
              Payment Records
            </Typography>
          }
          action={
            <Typography
              display={values.payments.length ? "none" : "block"}
              variant="caption"
              color="orange"
            >
              No records to show at the moment
            </Typography>
          }
        />
        <CardContent
          sx={{ display: values.payments.length ? "block" : "none" }}
        >
          <PaymentsOverview data={values.payments} />
        </CardContent>
      </Card>
    </Stack>
  );
}

export default UserProfilePage;
