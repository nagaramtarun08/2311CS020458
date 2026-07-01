import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Divider,
  Grid,
  Typography,
} from "@mui/material";

import NotificationCard from "../components/NotificationCard";
import NotificationFilter from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";

export default function NotificationsPage() {
  const {
    notifications,
    priorityNotifications,

    loading,
    error,

    page,
    setPage,

    limit,
    setLimit,

    type,
    setType,

    viewedNotifications,
    markAsViewed,

    refreshNotifications,
  } = useNotifications();

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography
        variant="h3"
        fontWeight="bold"
        gutterBottom
      >
        Notifications APP
      </Typography>

      <NotificationFilter
        page={page}
        setPage={setPage}
        limit={limit}
        setLimit={setLimit}
        type={type}
        setType={setType}
        refreshNotifications={refreshNotifications}
      />

      {loading && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 6,
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <>
          <Typography
            variant="h5"
            fontWeight="bold"
            mb={2}
          >
            Priority Inbox (Top 10)
          </Typography>

          {priorityNotifications.length === 0 ? (
            <Alert severity="info">
              No priority notifications available.
            </Alert>
          ) : (
            <Grid container spacing={2}>
              {priorityNotifications.map((notification) => (
                <Grid
                  item
                  xs={12}
                  md={6}
                  key={notification.ID}
                >
                  <NotificationCard
                    notification={notification}
                    viewedNotifications={viewedNotifications}
                    markAsViewed={markAsViewed}
                    priority={true}
                  />
                </Grid>
              ))}
            </Grid>
          )}

          <Divider sx={{ my: 5 }} />

          <Typography
            variant="h5"
            fontWeight="bold"
            mb={2}
          >
            All Notifications
          </Typography>

          {notifications.length === 0 ? (
            <Alert severity="info">
              No notifications found.
            </Alert>
          ) : (
            <Grid container spacing={2}>
              {notifications.map((notification) => (
                <Grid
                  item
                  xs={12}
                  md={6}
                  key={notification.ID}
                >
                  <NotificationCard
                    notification={notification}
                    viewedNotifications={viewedNotifications}
                    markAsViewed={markAsViewed}
                    priority={false}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </>
      )}
    </Container>
  );
}