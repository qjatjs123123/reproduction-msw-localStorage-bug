import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

export const blogHandlers = [
  http.get(`http://localhost:3000/api/blogs`, () => {
    return HttpResponse.json({
      list: [],
      totalCount: 42,
      totalPages: 9,
    });
  }),
];

export const server = setupServer(...blogHandlers);
