const API_URL =
  "http://4.224.186.213/evaluation-service/notifications";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwYXZhbmFuYW1kZXZ1bGE5QGdtYWlsLmNvbSIsImV4cCI6MTc4MjIwMTY0OSwiaWF0IjoxNzgyMjAwNzQ5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMjk4MDNiODEtZGMyNC00Zjc2LTliYWEtMTZkMTg5NzY4YWE3IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicGF2YW4iLCJzdWIiOiJlZjM1NzJhNS1kNjYyLTRjMGYtOWIyYi1iNWYyOWI1NGMzMWMifSwiZW1haWwiOiJwYXZhbmFuYW1kZXZ1bGE5QGdtYWlsLmNvbSIsIm5hbWUiOiJwYXZhbiIsInJvbGxObyI6Ii5hMjMxMjY1MTAxODkiLCJhY2Nlc3NDb2RlIjoiTVRxeGFyIiwiY2xpZW50SUQiOiJlZjM1NzJhNS1kNjYyLTRjMGYtOWIyYi1iNWYyOWI1NGMzMWMiLCJjbGllbnRTZWNyZXQiOiJ3RE1OUGhDR3N3bXRucVRLIn0.luIN5XLE1WwPS8Jd6rNPlcbgR1ElxlcRB1uUsNTfKPg";

export async function fetchNotifications(
  page = 1,
  limit = 10,
  type = "All"
) {
  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }

    const data = await response.json();

    return data.notifications || data || [];
  } catch (error) {
    return [];
  }
}