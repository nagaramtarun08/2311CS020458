import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
} from "@mui/material";

export default function NotificationCard({
  notification,
  viewedNotifications,
  markAsViewed,
  priority = false,
}) {
  const viewed = viewedNotifications.includes(notification.ID);

  return (
    <Card
      sx={{
        mb: 2,
        cursor: "pointer",
        transition: "0.3s",
        "&:hover": {
          boxShadow: 6,
        },
      }}
      onClick={() => markAsViewed(notification.ID)}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h6">
            {notification.Type}
          </Typography>

          <Stack direction="row" spacing={1}>
            {!viewed && (
              <Chip
                label="NEW"
                color="error"
                size="small"
              />
            )}

            {priority && (
              <Chip
                label="PRIORITY"
                color="warning"
                size="small"
              />
            )}
          </Stack>
        </Stack>

        <Typography variant="body1">
          {notification.Message}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 2 }}
        >
          {new Date(
            notification.Timestamp
          ).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
}