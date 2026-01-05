"use client";

import * as React from "react";
import { GridColDef, GridRowsProp, GridRowParams } from "@mui/x-data-grid";
import {
  Box,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Card,
  CardHeader,
  Paper,
  Button,
  AppBar,
  Toolbar,
  IconButton,
  Chip,
} from "@mui/material";
import { useListDailyActiveSubscribersQuery } from "@/lib/store/slices/apiSlice";
import DataTable from "@/components/datatable";
import moment from "moment";

interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface Membership {
  activeSubscriberCount: number;
  itemType: string;
  item: {
    _id: string | null;
    name: string | null;
  };
  users: (User | null)[];
}

interface SubscriptionRecord {
  _id: string;
  asOfDate: string;
  totalActiveSubscribers: number;
  memberships: Membership[];
  metadata: {
    generatedAt: string;
    source: string;
    timezone: string;
  };
}

interface SubscriptionDataGridWithSidebarProps {
  records: SubscriptionRecord[];
}

const SubscriptionDataGridWithSidebar: React.FC<
  SubscriptionDataGridWithSidebarProps
> = ({ records }) => {
  const [selectedRecord, setSelectedRecord] =
    React.useState<SubscriptionRecord | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  // Flatten data for DataGrid: each row = one day
  const rows = records.map((record) => ({
    id: record._id,
    date: new Date(record.asOfDate).toLocaleDateString(),
    totalActive: record.totalActiveSubscribers,
    membershipsCount: record.memberships.length,
    generatedAt: record.metadata.generatedAt,
    source: record.metadata.source,
    timezone: record.metadata.timezone,
  }));

  const columns: GridColDef[] = [
    { field: "_id", headerName: "ID", width: 10, disableExport: true },
    { field: "date", headerName: "Date", width: 130 },
    {
      field: "totalActive",
      headerName: "Total Active Subscribers",
      width: 180,
    },
    { field: "membershipsCount", headerName: "Memberships", width: 150 },
    {
      field: "generatedAt",
      headerName: "generatedAt",
      width: 200,
      valueFormatter: (value) => new Date(value).toLocaleString(),
    },
    {
      field: "source",
      headerName: "source",
      width: 200,
    },
    {
      field: "timezone",
      headerName: "timezone",
      width: 100,
      renderCell: (params) => params.row["metadata.timezone"],
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      renderCell: (params) => {
        return <Button onClick={() => handleRowClick(params.row)}>View</Button>;
      },
    },
  ];

  const handleRowClick = (params: GridRowParams) => {
    const record = records.find((r) => r._id === params.id);
    if (record) {
      setSelectedRecord(record);
      setDrawerOpen(true);
    }
  };

  return (
    <Box sx={{ height: 500, width: "100%", mt: 4 }}>
      <Card sx={{ width: "100%" }}>
        <CardHeader
          title={<Typography variant="h6">Daily Active Subscribers</Typography>}
        />
        <DataTable rows={rows} columns={columns} />
      </Card>

      {/* Sidebar Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{ zIndex: 10000 }}
      >
        <AppBar position="relative">
          <Toolbar>
            <Typography
              variant="h6"
              noWrap
              color="textPrimary"
              sx={{ flexGrow: 1 }}
              component="div"
            >
              Details
            </Typography>

            <IconButton color="inherit" aria-label="open drawer" edge="end">
              {/* <CloseIcon /> */}X
            </IconButton>
          </Toolbar>
        </AppBar>

        <Box sx={{ width: 400, p: 2 }}>
          {selectedRecord ? (
            <>
              <Typography variant="h6" gutterBottom>
                Details as of{" "}
                <Chip
                  color="info"
                  size="medium"
                  variant="filled"
                  label={moment(selectedRecord.asOfDate).format("MMM DD, YYYY")}
                />
              </Typography>

              <Typography variant="subtitle1" gutterBottom>
                Total Active Subscribers:{" "}
                {selectedRecord.totalActiveSubscribers}
              </Typography>
              <Divider sx={{ my: 1 }} />
              <Typography variant="subtitle1">Memberships:</Typography>
              <List>
                {selectedRecord.memberships.map((record, idx) => (
                  <Box key={idx} sx={{ mb: 2 }}>
                    <ListItem>
                      <ListItemText
                        primary={(record?.item && record.item.name) || "N/A"}
                        secondary={`Active Subscribers: ${record.activeSubscriberCount}`}
                      />
                    </ListItem>
                    {record.users.length > 0 ? (
                      <Paper
                        variant="outlined"
                        sx={{
                          maxHeight: 200,
                          overflowY: "auto",
                          m: 1,
                          p: 1,
                        }}
                      >
                        <List dense>
                          {record.users
                            .filter((u) => u !== null)
                            .map((user, idx) => (
                              <ListItem key={idx} divider>
                                <ListItemText
                                  primary={`${user!.firstName} ${user!.lastName}`}
                                  secondary={user!.email}
                                />
                              </ListItem>
                            ))}
                        </List>
                      </Paper>
                    ) : (
                      <Typography variant="body2" sx={{ px: 2 }}>
                        No users
                      </Typography>
                    )}
                    <Divider sx={{ my: 1 }} />
                  </Box>
                ))}
              </List>
            </>
          ) : null}
        </Box>
      </Drawer>
    </Box>
  );
};

export default function DailyActiveSubscribersPage() {
  const { data, isFetching } = useListDailyActiveSubscribersQuery(null);

  if (isFetching) return <p>loading....</p>;
  return (
    <div>
      <SubscriptionDataGridWithSidebar records={data.data} />
    </div>
  );
}
