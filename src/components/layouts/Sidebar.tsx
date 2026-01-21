import { useMemo, useState, useDeferredValue } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import { useGetUsersQuery } from "@/redux/features/users/usersApi";
import {
  selectUser,
  toggleUserSelection,
} from "@/redux/features/users/usersSlice";

import { useAppDispatch, useAppSelector } from "@/redux/app/hooks";

const Sidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, isLoading, isError } = useGetUsersQuery();

  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);

  const selectedUsers = useAppSelector(
    (state) => state.users.selectedUsers
  );

  const isSelected = (id: number) =>
    selectedUsers.some((u) => u.id === id);

  const filteredUsers = useMemo(() => {
    if (!data?.users) return [];
    if (!deferredSearch) return data.users;

    const query = deferredSearch.toLowerCase();

    return data.users.filter((user) => {
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
      return (
        fullName.includes(query) ||
        user.email.toLowerCase().includes(query)
      );
    });
  }, [data?.users, deferredSearch]);

  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-16 rounded-md bg-muted animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 text-sm text-red-500">
        Failed to load users
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col border-r">
      {/* Search */}
      <div className="p-3 flex flex-col gap-2 border-b">
        <Label className="text-2xl font-bold">Users</Label>

        <Input
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <span className="text-xs text-muted-foreground">
          Showing {filteredUsers.length} of {data?.total ?? 0} users
        </span>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {filteredUsers.map((user) => (
         <Card
         key={user.id}
         onClick={() => dispatch(selectUser(user))}
         className="cursor-pointer hover:bg-muted/50 transition"
       >
         <CardContent className="relative p-3 flex items-center gap-3">
           {/*  Checkbox – top left */}
           <Checkbox
             checked={isSelected(user.id)}
             onClick={(e) => e.stopPropagation()}
             onCheckedChange={() =>
               dispatch(toggleUserSelection(user))
             }
             className="absolute top-2 left-2"
           />
       
           {/* Avatar */}
           <img
             src={user.image}
             alt={`${user.firstName} ${user.lastName}`}
             className="h-10 w-10 rounded-full object-cover ml-6"
           />
       
           {/* Info */}
           <div className="flex flex-col">
             <span className="text-sm font-medium leading-none">
               {user.firstName} {user.lastName}
             </span>
             <span className="text-xs text-muted-foreground">
               {user.email}
             </span>
           </div>
         </CardContent>
       </Card>
       
        ))}

        {filteredUsers.length === 0 && (
          <div className="text-xs text-muted-foreground text-center py-6">
            No users found
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
