"use client";

import React from "react";
import { GridColDef } from "@mui/x-data-grid";
import DataTable from "@/components/datatable";
import moment from "moment";
import CONSTANTS from "@/constants/constant";

const columns: GridColDef[] = [
  { field: "id", headerName: "ID", width: 10 },
  //   { field: "userId", headerName: "User ID", width: 200 },
  { field: "amount", headerName: "Amount", width: 150 },
  { field: "currency", headerName: "Currency", width: 100 },
  { field: "paymentMode", headerName: "Payment Mode", width: 150 },
  { field: "transactionId", headerName: "Transaction ID", width: 200 },
  { field: "paymentStatus", headerName: "Payment Status", width: 150 },
  { field: "additionalCharges", headerName: "Additional Charges", width: 150 },
  { field: "gst", headerName: "GST", width: 100 },
  { field: "itemType", headerName: "Item Type", width: 150 },
  { field: "item", headerName: "Item ID", width: 150 },
  {
    field: "createdAt",
    headerName: "Created At",
    width: 180,
    renderCell: (params) =>
      params.value ? moment(params.value).format(CONSTANTS.TZFORMAT) : "N/A",
  },
  {
    field: "updatedAt",
    headerName: "Updated At",
    width: 180,
    renderCell: (params) =>
      params.value ? moment(params.value).format(CONSTANTS.TZFORMAT) : "N/A",
  },

  { field: "totalAmount", headerName: "Total Amount", width: 150 },
  { field: "notes", headerName: "Notes", width: 250 },
];

function PaymentsOverview({ data = [] }: any) {
  return (
    <DataTable
      rows={data.map((item: any, index: number) => ({
        ...item,
        id: index + 1,
      }))}
      columns={columns}
      containerStyles={{ height: 500 }}
    />
  );
}

export default PaymentsOverview;
