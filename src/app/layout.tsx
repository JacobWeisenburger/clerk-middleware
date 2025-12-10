import { currentUser } from '@clerk/nextjs/server'

export default async function RootLayout ( { children }: Readonly<{ children: React.ReactNode }> ) {
    const user = await currentUser()
    console.log( { user } ) // always null

    return <html lang='en'>
        <body>
            {children}
        </body>
    </html>
}