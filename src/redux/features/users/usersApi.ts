import { baseApi } from "@/redux/services/baseApi";
import type { GetUsersResponse } from "@/types";


export const usersApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getUsers: builder.query<GetUsersResponse, void>({
            query: () => ({
                url: "/users",
                method: "GET"
            }),
            providesTags: ["Users"],
        }),
    }),
});

export const { useGetUsersQuery } = usersApi;
