import type { Metadata } from "next";
import { Prose } from "@/components/ui/Prose";
import { TOTAL_LESSONS } from "@/lib/content";
import { SITE_NAME } from "@/lib/brand";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <Prose title="Terms">
      <p>
        {SITE_NAME} is a free course for learning JavaScript. You can use it for yourself, in class or with friends.
      </p>
      <h2>The certificate</h2>
      <p>
        The certificate shows that you finished all {TOTAL_LESSONS} lessons on this site. It is not an accredited
        qualification.
      </p>
      <h2>Your progress</h2>
      <p>Progress lives in your browser. If you clear your browser data or change device, it cannot be recovered.</p>
      <h2>No guarantee</h2>
      <p>
        The site is provided as it is. Lessons are tested, but mistakes can happen, and the site may change or go
        offline.
      </p>
      <h2>The source code</h2>
      <p>
        The code behind this site is open source under the{" "}
        <a href="https://github.com/Genius-mu/javascript-mastery/blob/main/LICENSE">MIT license</a>.
      </p>
    </Prose>
  );
}
