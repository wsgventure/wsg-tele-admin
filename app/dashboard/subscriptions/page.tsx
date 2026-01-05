"use client";

import React from "react";
import { useListSubscriptionQuery } from "@/lib/store/slices/apiSlice";
import { Box, Button, Card, CardHeader, Typography } from "@mui/material";
import DataTable from "@/components/datatable";
import { GridColDef } from "@mui/x-data-grid";
import moment from "moment";
import CONSTANTS from "@/constants/constant";

const columns: GridColDef[] = [
  {
    field: "_id",
    headerName: "ID",
    width: 1,
  },
  {
    field: "user",
    headerName: "User",
    width: 100,
    renderCell: (params) => {
      return params.value
        ? `${params.value.firstName} ${params.value.lastName}, ${params.value.email}`
        : "N/A";
    },
  },
  {
    field: "itemType",
    headerName: "Item Type",
    width: 180,
    renderCell: (params) => params.value || "N/A",
  },
  {
    field: "item",
    headerName: "Item",
    width: 180,
    renderCell: (params) => {
      return params.value?.name || "N/A";
    },
  },
  {
    field: "startDate",
    headerName: "startDate",
    width: 200,
    renderCell: (params) =>
      params.value ? moment(params.value).format(CONSTANTS.TZFORMAT) : "N/A",
  },
  {
    field: "endDate",
    headerName: "endDate",
    width: 200,
    renderCell: (params) =>
      params.value ? moment(params.value).format(CONSTANTS.TZFORMAT) : "N/A",
  },
  {
    field: "status",
    headerName: "status",
    width: 180,
  },
  {
    field: "payment",
    headerName: "Payment Record",
    width: 180,
  },
];

function SubscriptionsListPage() {
  const { data, isFetching } = useListSubscriptionQuery({ page: 1, limit: 10 });
  return (
    <Card square>
      <CardHeader
        title={
          <Typography variant="h6" fontWeight="bold">
            Subscriptions
          </Typography>
        }
        action={null}
      />
      <DataTable
        rows={
          data
            ? data?.data?.map((item: any, index: number) => ({
                ...item,
                id: index + 1,
              }))
            : []
        }
        loading={isFetching}
        columns={columns}
      />
    </Card>
  );
}

export default SubscriptionsListPage;
