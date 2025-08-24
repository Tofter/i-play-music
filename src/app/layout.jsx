import Player from "@/components/player";
import PlayerProvider from "@/providers/player-provider";

export const metadata = {
    title: {
        template: '%s | iPlayMusic',
        default: 'iPlayMusic',
    },
    description: "Listen to music",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`antialiased`}>
                <PlayerProvider>
                    {children}
                    <Player />
                </PlayerProvider>
            </body>
        </html>
    );
}
