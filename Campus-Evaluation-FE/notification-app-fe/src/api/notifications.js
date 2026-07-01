import axios from "axios";

const BASE_URL = "http://4.224.185.213/evaluation-service";

export const fetchNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {
  const token = localStorage.getItem("token");

  const params = {
    page,
    limit,
  };

  if (type !== "") {
    params.notification_type = type;
  }

  const response = await axios.get(
    `${BASE_URL}/notifications`,
    {
      params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};