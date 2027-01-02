import type { Metadata } from "next";
import { Prose } from "@/components/ui/Prose";
import { SITE_NAME } from "@/lib/brand";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <Prose title="Privacy">
      <p>{SITE_NAME} has no accounts and no database. It does not ask for your email or a password.</p>
      <h2>What is saved</h2>
      <p>
        The name you type, your daily goal, XP, gems, streak, finished lessons, notes and the code you write in
        challenges. All of it is stored in your own browser with local storage. The site does not send it anywhere.
      </p>
      <h2>Code you run</h2>
      <p>Your code runs inside your browser. It is not uploaded to a server.</p>
      <h2>Delete your data</h2>
      <p>
        Reset your progress on the profile page, or clear this site&apos;s data in your browser settings to remove your
        name as well.
      </p>
      <h2>Hosting</h2>
      <p>
        The company that hosts this site may keep standard server logs, such as your IP address and the pages you
        opened.
      </p>
    </Prose>
  );
}
