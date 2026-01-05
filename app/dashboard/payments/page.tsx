"use client";

import React from "react";
import { GridColDef } from "@mui/x-data-grid";
import { useListPaymentQuery } from "@/lib/store/slices/apiSlice";
import { Card, CardHeader, Typography } from "@mui/material";
import DataTable from "@/components/datatable";
import moment from "moment";
import CONSTANTS from "@/constants/constant";

const columns: GridColDef[] = [
  { field: "id", headerName: "ID", width: 50 },
  {
    field: "user",
    headerName: "User ID",
    width: 200,
    renderCell: (params) => (params.value ? params.value.email : "N/A"),
  },
  { field: "amount", headerName: "Amount", width: 150 },
  { field: "currency", headerName: "Currency", width: 100 },
  { field: "paymentMode", headerName: "Payment Mode", width: 150 },
  { field: "transactionId", headerName: "Transaction ID", width: 200 },
  { field: "paymentStatus", headerName: "Payment Status", width: 150 },
  { field: "gst", headerName: "GST", width: 100 },
  { field: "itemType", headerName: "Item Type", width: 150 },
  {
    field: "item",
    headerName: "Item",
    width: 150,
    renderCell: (params) => (params.value ? params.value.name : "N/A"),
  },
  {
    field: "createdAt",
    headerName: "Created At",
    width: 120,
    renderCell: (params) =>
      params.value ? moment(params.value).format(CONSTANTS.TZFORMAT) : "N/A",
  },
  {
    field: "updatedAt",
    headerName: "Updated At",
    width: 120,
    renderCell: (params) =>
      params.value ? moment(params.value).format(CONSTANTS.TZFORMAT) : "N/A",
  },

  { field: "totalAmount", headerName: "Total Amount", width: 150 },
  { field: "notes", headerName: "Notes", width: 250 },
];

function PaymentsListPage() {
  const { data, isFetching } = useListPaymentQuery({ page: 1, limit: 10 });
  return (
    <Card square>
      <CardHeader
        title={
          <Typography variant="h6" fontWeight="bold">
            Payments
          </Typography>
        }
        action={null}
      />
      <DataTable
        rows={
          data
            ? data.data.map((item: any, index: number) => ({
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

export default PaymentsListPage;
