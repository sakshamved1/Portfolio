
export default function ContactMePage() {

  return (
    <>
      <section className="relative px-20 pt-20 pb-10 overflow-hidden">
        <div className="flex justify-center">
          <h1 className="!text-5xl font-semibold uppercase tracking-wider text-color-change-animation">Contact Me</h1>
        </div>
      </section>

      <section id="contact" className="container mx-auto">
        <div className="grid md:grid-cols-2 my-12 md:my-16 gap-4 relative">
          <div className="z-10">
            <h5 className="text-4xl font-bold text-white my-2">Reach Out to Me</h5>
            <p className="text-[#ADB7BE] mb-4 max-w-md">
              I am a Full-Stack Developer with expertise in React, Node.js, Express, MongoDB, and Python.
              I&apos;m passionate about building secure, scalable web applications and integrating generative AI. Feel free to reach out to discuss development opportunities or projects.
              I&apos;m always excited to connect with fellow developers and tech enthusiasts!
            </p>
            <div className="socials flex flex-row gap-2">
              <a href="mailto:sakshamved111@gmail.com" className="text-neon-cyan underline">sakshamved111@gmail.com</a>
            </div>
          </div>
          <div>
            <form
              action="https://formspree.io/f/xwplpbrq"
              method="POST"
            >
              <div className="mb-6">
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-white"
                >
                  Your email
                </label>
                <input
                  type="email"
                  name="_replyto"
                  id="email"
                  className="bg-gray-[#18191E] border border-[#33353F] bg-[#18191E] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="mb-6">
                <label
                  htmlFor="subject"
                  className="block mb-2 text-sm font-medium text-white"
                >
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  className="bg-gray-[#18191E] border border-[#33353F] bg-[#18191E] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5"
                  placeholder="Project or collaboration"
                />
              </div>
              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block mb-2 text-sm font-medium text-white"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="bg-gray-[#18191E] border border-[#33353F] bg-[#18191E] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5"
                  placeholder="Tell me about your project"
                />
              </div>
              <div className="mb-6">
                <button
                  type="submit"
                  className="cursor-pointer bg-rose-500 hover:bg-rose-700 text-white font-medium py-2.5 px-5 rounded-lg w-full"
                >
                  Send message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}