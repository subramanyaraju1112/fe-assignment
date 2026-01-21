import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useAppSelector } from "@/redux/app/hooks";

const Home: React.FC = () => {
    const user = useAppSelector((state) => state.users.selectedUser);
    const selectedUsers = useAppSelector(
        (state) => state.users.selectedUsers
    );

    if (!user) {
        return (
            <div className="h-full flex items-center justify-center text-muted-foreground">
                Select a user from the list to view details
            </div>
        );
    }

    return (
        <div className="p-6 h-full overflow-y-auto">
            <Card className="max-w-8xl">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={user.image} />
                        <AvatarFallback>
                            {user.firstName[0]}
                            {user.lastName[0]}
                        </AvatarFallback>
                    </Avatar>

                    <div>
                        <CardTitle className="text-2xl">
                            {user.firstName} {user.lastName}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                            {user.email}
                        </p>
                        <Badge className="mt-2">{user.role}</Badge>
                    </div>
                </CardHeader>

                <Separator />

                <CardContent className="space-y-4 pt-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="font-medium">Age</span>
                            <p className="text-muted-foreground">{user.age}</p>
                        </div>

                        <div>
                            <span className="font-medium">Gender</span>
                            <p className="text-muted-foreground">{user.gender}</p>
                        </div>

                        <div>
                            <span className="font-medium">Phone</span>
                            <p className="text-muted-foreground">{user.phone}</p>
                        </div>

                        <div>
                            <span className="font-medium">University</span>
                            <p className="text-muted-foreground">{user.university}</p>
                        </div>
                    </div>

                    <Separator />

                    <div>
                        <span className="font-medium text-sm">Address</span>
                        <p className="text-sm text-muted-foreground">
                            {user.address.address}, {user.address.city},{" "}
                            {user.address.stateCode}
                        </p>
                    </div>

                    <div>
                        <span className="font-medium text-sm">Company</span>
                        <p className="text-sm text-muted-foreground">
                            {user.company.title} — {user.company.name}
                        </p>
                    </div>
                </CardContent>
            </Card>
            <div className="p-6 h-full overflow-y-auto relative">
                {/* existing Card content */}

                {/* Floating Selected Count */}
                {selectedUsers.length > 0 && (
                    <div className="fixed bottom-6 right-6 z-50">
                        <Badge className="px-4 py-2 text-sm shadow-lg">
                            {selectedUsers.length} selected
                        </Badge>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
