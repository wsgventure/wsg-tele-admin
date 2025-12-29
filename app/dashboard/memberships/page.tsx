"use client";

import React from "react";
import { GridColDef } from "@mui/x-data-grid";
import DataTable from "@/components/datatable";
import { Button, Card, CardHeader, Tooltip, Typography } from "@mui/material";
import Link from "next/link";
import NAV_LINKS from "@/constants/navlinks";
import { useAppSelector } from "@/lib/store/hooks";
import EditIcon from "@mui/icons-material/Edit";
import { useMembershipsQuery } from "@/lib/store/slices/apiSlice";
import moment from "moment";
import CONSTANTS from "@/constants/constant";

function MembershipListPage() {
  useMembershipsQuery(null);
  const data = useAppSelector((state) => state.content.memberships.data);

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 20 },
    { field: "name", headerName: "Name", width: 200 },
    { field: "description", headerName: "Description", width: 300 },
    {
      field: "price",
      headerName: "Price",
      type: "number",
      width: 100,
      valueFormatter: (value) => `₹ ${value}`,
    },
    {
      field: "totalPrice",
      headerName: "Total Price",
      type: "number",
      width: 100,
      valueFormatter: (value) => `₹ ${value}`,
    },
    { field: "credits", headerName: "Credits", type: "number", width: 150 },
    {
      field: "duration",
      headerName: "Duration",
      width: 150,
      renderCell: (params) => `${params.value.value} ${params.value.unit}`,
    },
    {
      field: "isFreePlan",
      headerName: "Free Plan",
      type: "boolean",
      width: 100,
    },
    {
      field: "isDefaultPlan",
      headerName: "Default Plan",
      type: "boolean",
      width: 100,
    },
    {
      field: "isSpecialUserPlan",
      headerName: "Spl. User Access",
      type: "boolean",
      width: 120,
    },
    { field: "isActive", headerName: "Active", type: "boolean", width: 100 },
    {
      field: "permissions",
      headerName: "Screens",
      width: 200,
      renderCell: (params) => {
        return (
          <Button
            size="small"
            onClick={() => alert(JSON.stringify(params.value))}
          >
            show
          </Button>
        );
      },
    },
    {
      field: "createdAt",
      headerName: "Created At",
      width: 200,
      renderCell: (params) =>
        params.value ? moment(params.value).format(CONSTANTS.TZFORMAT) : "N/A",
    },
    {
      field: "updatedAt",
      headerName: "Updated At",
      width: 220,
      renderCell: (params) =>
        params.value ? moment(params.value).format(CONSTANTS.TZFORMAT) : "N/A",
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 200,
      renderCell: (params) => (
        <Tooltip title="update details">
          <Button
            LinkComponent={Link}
            href={`/dashboard/memberships/new?update=true&id=${params.row._id}`}
            startIcon={<EditIcon />}
            size="small"
            color="warning"
            variant="outlined"
          >
            Update
          </Button>
        </Tooltip>
      ),
    },
  ];

  return (
    <Card square>
      <CardHeader
        title={
          <Typography variant="h6" fontWeight="bold">
            Memberships
          </Typography>
        }
        action={
          <Link href={NAV_LINKS.ADDNEWMEMBERSHIP}>
            <Button variant="contained" size="small" startIcon={"+"}>
              Add New
            </Button>
          </Link>
        }
      />
      <DataTable rows={data} columns={columns} />
    </Card>
  );
}

export default MembershipListPage;
