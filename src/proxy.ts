import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

console.log( 'proxy.ts' ) // works

const isPublicRoute = createRouteMatcher( [
    '/signin(.*)',
] )

export default clerkMiddleware(
    async ( auth, req ) => {
        console.log( 'clerkMiddleware' ) // never called
        if ( !isPublicRoute( req ) ) {
            await auth.protect() // never called
        }
    },
    { debug: true },
)

export const config = {
    matcher: '/:path*', // Matches all paths
}