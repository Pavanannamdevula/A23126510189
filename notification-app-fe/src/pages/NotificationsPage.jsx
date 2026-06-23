import { useState } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
  Card,
  CardContent,
  Chip,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { useNotifications } from "../hooks/useNotifications";

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  const { notifications, totalPages, loading, error } =
    useNotifications(filter, page);

  const unreadCount = notifications.length;

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "Placement":
        return "success";
      case "Result":
        return "primary";
      case "Event":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Box

sx={{

minHeight:"100vh",

background:
"linear-gradient(135deg,#f5f7fb,#eef2ff)",

p:4

}}

>
      <Stack direction="row" alignItems="center" spacing={2} mb={3}>
        <Badge badgeContent={unreadCount} color="primary">
          <NotificationsIcon fontSize="large" />
        </Badge>
<Typography

variant="h3"

fontWeight="800"

sx={{

background:
"linear-gradient(90deg,#2563eb,#7c3aed)",

WebkitBackgroundClip:"text",

color:"transparent"

}}

>

Campus Notifications

</Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      {loading && (
        <Box
 sx={{
  display:"flex",
  justifyContent:"center",
  py:5
 }}
>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">{error}</Alert>
      )}

      {!loading && !error && notifications.length === 0 && (
        <Alert severity="info">
          No notifications found
        </Alert>
      )}

      {!loading && !error && notifications.length > 0 && (
        <Stack spacing={2}>
          {notifications.map((notification) => (
            <Card key={notification.ID}>
              <CardContent>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="h6">
                    {notification.Message}
                  </Typography>

                  <Chip
                    label={notification.Type}
                    color={getTypeColor(notification.Type)}
                  />
                </Stack>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  mt={1}
                >
                  {notification.Timestamp}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

    <Box
  sx={{
    display:"flex",
    justifyContent:"center",
    mt:4
  }}
>
        <Pagination
          count={totalPages || 1}
          page={page}
          onChange={handlePageChange}
          color="primary"
        />
      </Box>
    </Box>
  );
}