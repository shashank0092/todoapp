import React from 'react';

export type WithoutLogin = {
  Auth: { setUser: React.Dispatch<React.SetStateAction<any>> };
};
