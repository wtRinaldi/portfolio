<template>
  <section class="px-4 sm:px-6" aria-labelledby="endorsements-heading">
    <div class="max-w-6xl mx-auto">
      <h2 id="endorsements-heading" class="text-3xl font-bold text-center text-gray-800 mb-10">
        What colleagues say
      </h2>

      <!-- Featured -->
      <div class="grid gap-6 lg:grid-cols-3 items-start">
        <figure
          v-for="e in featured"
          :key="e.name"
          class="m-0 flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <span class="quote-mark" aria-hidden="true">&ldquo;</span>
          <blockquote class="m-0 text-lg font-medium leading-snug text-gray-900 lg:min-h-[6.25rem]">
            {{ e.pullQuote }}
          </blockquote>

          <figcaption class="mt-5 border-t border-gray-100 pt-4">
            <p class="m-0 font-semibold text-gray-900">{{ e.name }}</p>
            <p class="m-0 text-sm text-gray-600">{{ e.title }} &middot; {{ e.company }}</p>
          </figcaption>

          <details class="full-text mt-4">
            <summary class="cursor-pointer text-sm font-semibold text-blue-600 hover:text-blue-800">
              Read full recommendation
            </summary>
            <div class="mt-3 space-y-3 text-sm leading-relaxed text-gray-700">
              <p v-for="(para, i) in paragraphs(e.statement)" :key="i" class="m-0">{{ para }}</p>
            </div>
          </details>
        </figure>
      </div>

      <!-- Shorter quotes -->
      <div class="mt-6 grid gap-6 md:grid-cols-2 items-start">
        <figure
          v-for="e in supporting"
          :key="e.name"
          class="m-0 rounded-xl border border-gray-200 bg-white/70 p-5"
        >
          <blockquote class="m-0 text-gray-800">&ldquo;{{ e.pullQuote }}&rdquo;</blockquote>
          <figcaption class="mt-3 text-sm text-gray-600">
            <span class="font-semibold text-gray-900">{{ e.name }}</span>
            &middot; {{ e.title }} &middot; {{ e.company }}
          </figcaption>
          <details class="full-text mt-3">
            <summary class="cursor-pointer text-sm font-semibold text-blue-600 hover:text-blue-800">
              Read full recommendation
            </summary>
            <div class="mt-3 space-y-3 text-sm leading-relaxed text-gray-700">
              <p v-for="(para, i) in paragraphs(e.statement)" :key="i" class="m-0">{{ para }}</p>
            </div>
          </details>
        </figure>
      </div>

      <!-- One-liners -->
      <p class="mt-8 text-center text-sm text-gray-600">
        Also recommended by
        <template v-for="(e, i) in alsoRecommended" :key="e.name">
          <span class="font-semibold text-gray-900">{{ e.name }}</span>
          ({{ e.title }}, {{ e.company }}){{ i < alsoRecommended.length - 2 ? ', ' : i === alsoRecommended.length - 2 ? ' and ' : '.' }}
        </template>
      </p>
    </div>
  </section>
</template>

<script setup>
// Original recommendations are kept verbatim in `statement`; `pullQuote` is an exact excerpt from it.
const endorsements = [
  {
    name: 'Ethan S.',
    title: 'Principal Software Engineer',
    company: 'Zimmer Biomet',
    tier: 'featured',
    pullQuote: 'His technical capabilities are excellent and he fit into the team seamlessly.',
    statement: `I strongly recommend William.<br><br>
          I worked with William at Zimmer Biomet as his team lead developing a greenfield application. His technical capabilities are excellent and he fit into the team seamlessly.<br><br>
          Anyone interested in a senior front-end engineer would be well served to pick him up!`
  },
  {
    name: 'Nicole B.',
    title: 'Vice President of R&D',
    company: 'CastleBranch',
    tier: 'featured',
    pullQuote: 'It became clear quickly that I would not need to prioritize his skill development—he was already capable beyond his title.',
    statement: `William Rinaldi was first introduced to me as a Front-End Developer (FED) on a UI/UX team that began reporting to me at a compliance company developing a new SaaS product.
          It became clear quickly that I would not need to prioritize his skill development—he was already capable beyond his title.
          His abilities allowed us to develop a trusted rapport, and I knew his recommendations would be beneficial for our progress.
          Though William and I have not worked together for years, I am confident that his passion for his craft has not faltered, and highly recommend him for any role where FED is a key focus. <br><br>
          JavaScript. Vue. React. CSS. HTML. Yes, he possesses these skills among others. What is of equal importance are his sense of team and calm disposition. The best SDLCs and most understanding business partners do not shield developers from pressures that can create a hostile work environment.
          I have seen firsthand William’s ability to diffuse situations, reframe a problem, and create cohesiveness within a group to work together toward a favorable outcome. <br><br>
          At the time, the only development methodology used across teams, Waterfall, was resulting in poor response to our SDLC life cycle. A readily apparent challenge was in the hand-off of code from the backend developers to FEDs like William.
          He brought forward the recommendation to utilize behavior-driven development for better definition in testing. This recommendation was implemented on a project and further revealed a product requirements change needed, which William was involved in helping to modify. <br><br>
          William entered development with the company on a new team, a re-attempt to focus on the user experience within the new software. As such, much of what he was developing initially were iterations previously developed by back-end developers stretching their skills and capabilities.
          This and poor business guidance resulted in a completely coupled framework. William was one of two team members to put together a proposal to decouple the UI from the backend of the new software.
          This recommendation was considered seriously – even beyond William’s departure from the organization and was eventually implemented resulting in development time savings (among other ROI).
          William’s personality coupled with his skills and experience make him a top candidate for any organization with any level FED needs.`
  },
  {
    name: 'Aaron W.',
    title: 'UI/UX Manager',
    company: 'CastleBranch',
    tier: 'featured',
    pullQuote: 'William … became the central point for all front-end development project needs.',
    statement: `William joined CastleBranch in December of 2018 and became the central point for all front-end development project needs. <br><br>
          His dedication and devotion to improving our processes, adding structure to our front-end code base, and his desire to learn and grow were pivotal to the success of many projects. <br><br>
          William supported more refined standards and consistency in the development of our user interfaces and front-end code bases. <br><br>
          He was a critical team member in improving both our internal utilities and client-facing applications. <br><br>
          He was always willing to share his learnings and updates with the team.`
  },
  {
    name: 'Salim E.',
    title: 'Senior Software Engineer',
    company: 'Vanguard',
    tier: 'supporting',
    pullQuote: 'William shares a characteristic I value deeply — he does not give up until all requirements have been met.',
    statement: `I had the pleasure of working with William for over a year. During that time, William was a UI developer on my team.<br><br>
          We worked specifically with Angular JS on the front end for Vanguard Personal Advisor Services webpages. William displayed great initiative and was able to follow instructions concisely.<br><br>
          He was always available, and while I was training him, William was very excited and eager to learn about Vanguard's systems and software design.<br><br>
          William completed his tasks on time and was not afraid to ask questions if he was stuck on a particular problem.<br><br>
          We did a lot of pair programming, and William would volunteer his efforts when discussing implementation of the solutions.<br><br>
          I was very glad to have William as a part of my team, which consisted of 3–4 developers. William is a team player and gets along with everyone.<br><br>
          He is very determined when finding a solution to assigned work. I noticed that he pays attention to detail, which is very important when working with JavaScript and Angular.<br><br>
          Best of all, William shares a characteristic I value deeply — he does not give up until all requirements have been met.<br><br>
          I highly recommend William for any front-end developer role. I have no doubts that your clients will be satisfied with his results.`
  },
  {
    name: 'Allie W.',
    title: 'Application Developer III',
    company: 'Vanguard',
    tier: 'supporting',
    pullQuote: 'His problem-solving skills made him an invaluable asset to our team in the UI space.',
    statement: `I had the great opportunity to be William Rinaldi’s teammate at Vanguard over the past year.<br><br>
          Throughout this time, he always demonstrated a great willingness to learn and constantly strive to improve when possible.<br><br>
          He has a great work ethic, always going out of his way to try to improve a design or make the best option available work.<br><br>
          He is adaptable and was able to step into key roles when other team members were absent.<br><br>
          On our team, William really molded himself a key role as a very important UI developer with his Angular JS skills.<br><br>
          His problem-solving skills made him an invaluable asset to our team in the UI space.<br><br>
          William is always willing to help someone when they need his help and never afraid to share his ideas with his teammates.<br><br>
          In addition to this, he brings a lighthearted, fun atmosphere to work and really cares about his teammates.`
  },
  {
    name: 'Dan S.',
    title: 'Sr. Director of Software Engineering',
    company: 'CastleBranch',
    tier: 'also',
    statement: 'I highly recommend William and his capabilities and skill set.'
  },
  {
    name: 'Nathan B.',
    title: 'Software Engineer III',
    company: 'Semsee',
    tier: 'also',
    statement: 'He did a lot of great work for us! Recommended.'
  }
]

const featured = endorsements.filter(e => e.tier === 'featured')
const supporting = endorsements.filter(e => e.tier === 'supporting')
const alsoRecommended = endorsements.filter(e => e.tier === 'also')

const paragraphs = text =>
  text.split(/<br\s*\/?>\s*<br\s*\/?>/).map(p => p.replace(/\s+/g, ' ').trim()).filter(Boolean)
</script>

<style scoped>
.quote-mark {
  display: block;
  height: 2.25rem;
  font-size: 4rem;
  line-height: 1;
  font-weight: 900;
  color: #2563eb;
}

.full-text summary {
  list-style: none;
}
.full-text summary::-webkit-details-marker {
  display: none;
}
.full-text summary::after {
  content: ' +';
}
.full-text[open] summary::after {
  content: ' −';
}
</style>
