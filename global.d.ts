declare global {
  namespace NodeJS {
    interface ProcessEnv {
      MAVEN_PRIVATE_KEY?: string;
      MAVEN_ENCRYPTION_SECRET?: string;
    }
  }

  interface Window {
    Maven?: {
      ChatWidget?: {
        load: (config: {
          organizationId: string;
          agentId: string;
          bgColor?: string;
          textColor?: string;
          buttonLabel?: string;
          signedUserData?: string;
          horizontalPosition?: string;
          verticalPosition?: string;
        }) => void;
      };
    };
  }
}

export {};
