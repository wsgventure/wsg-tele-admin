"use client";

import React from "react";
import { GridColDef } from "@mui/x-data-grid";
import { Button, Card, CardHeader, Stack, Typography } from "@mui/material";
import DataTable from "@/components/datatable";
import Link from "next/link";
import NAV_LINKS from "@/constants/navlinks";
import { useUsersQuery } from "@/lib/store/slices/apiSlice";
import { useAppSelector } from "@/lib/store/hooks";

const columns: GridColDef[] = [
  { field: "_id", headerName: "ID", width: 50 },
  { field: "email", headerName: "Email", width: 200 },
  {
    field: "firstName",
    headerName: "Name",
    width: 150,
    renderCell: (param) => `${param.row.firstName} ${param.row.lastName}`,
  },
  { field: "mobileNumber", headerName: "Mobile Number", width: 150 },
  { field: "isVerified", headerName: "Verified", width: 100, type: "boolean" },
  {
    field: "action",
    headerName: "Actions",
    width: 200,
    renderCell: (params) => {
      return (
        <Stack direction="row" spacing={1}>
          <Link href={NAV_LINKS.USERDETAILS(params.row._id)}>
            <Button size="small">View Profile</Button>
          </Link>
          <Button size="small" disabled={params.row.isBlocked}>
            {params.row.isBlocked ? "Blocked" : "Block"}
          </Button>
        </Stack>
      );
    },
  },
];

function ListUsersPage() {
  const data = useAppSelector((state) => state.content.users.data);
  useUsersQuery({ page: 1, limit: 10000 });
  return (
    <Card square>
      <CardHeader
        title={
          <Typography variant="h6" fontWeight="bold">
            All Users
          </Typography>
        }
      />
      <DataTable rows={data} columns={columns} />
    </Card>
  );
}

export default ListUsersPage;
