export interface User {
  id: string;
  userName: string;
  firstName: string;
  lastName: string;
  email: string;
  userRole: string;
  userStatus: string;
  userSubscriptionStatus: string;
  createdDate: string;
  planExpireDate: string;
  photo?: {
    id: string | null;
    mainUrl: string | null;
    editedUrl: string | null;
    thumbUrl: string | null;
  };
}
