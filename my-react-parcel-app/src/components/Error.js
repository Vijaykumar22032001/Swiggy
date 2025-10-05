import React from 'react'
import { useRouteError } from 'react-router'

export default function Error() {
    const error = useRouteError();
    console.error(error);
  return (
    <div>
        <h1>Oops!</h1>
        <h2>Something went wrong</h2>
        <p>{error.statusText || error.message}</p>

    </div>
  )
}
