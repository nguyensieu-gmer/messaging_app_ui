import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { LogIn } from "./subComponents/LogIn.jsx";
import { SignUp } from "./subComponents/SignUp.jsx";
import { Dashboard } from "./component/Dashboard.jsx";
import { ChatBox } from "./subComponents/ChatBox.jsx";
import { Profile } from "./subComponents/Profile.jsx";
import { ProtectedRouter } from "./component/ProtectedRouter.jsx";
import { GuestRouter } from "./component/GuestRouter.jsx";
import { UserProfile } from "./subComponents/UserProfile.jsx";
import { UserNameChange } from "./subComponents/UserNameChange.jsx";
import { UserEmailChange } from "./subComponents/userEmailChange.jsx";
import { DefaultChatBox } from "./subComponents/DefaultChatBox.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      // protected router
      {
        element: <ProtectedRouter />,
        children: [
          {
            element: <Dashboard />,
            children: [
              { index: true, element: <DefaultChatBox /> },
              { path: "chat/:conversationId", element: <ChatBox /> },
              {
                path: "profile",
                element: <Profile />,
                children: [
                  { element: <UserProfile />, index: true },
                  { path: "username", element: <UserNameChange /> },
                  { path: "useremail", element: <UserEmailChange /> },
                ],
              },
            ],
          },
        ],
      },

      // public router
      {
        element: <GuestRouter />,
        children: [
          { path: "log-in", element: <LogIn /> },
          { path: "sign-up", element: <SignUp /> },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
