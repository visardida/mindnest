export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-sage-100">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-serif text-xl font-medium text-sage-800">
            MindNest
          </span>
          <p className="text-sm text-sage-500">
            Postpartum mindfulness & psychology support
          </p>
        </div>

        <div className="flex gap-8 text-sm text-sage-500">
          <a href="#about" className="hover:text-sage-700 transition-colors">
            About
          </a>
          <a href="#sessions" className="hover:text-sage-700 transition-colors">
            Sessions
          </a>
          <a href="#faq" className="hover:text-sage-700 transition-colors">
            FAQ
          </a>
          <a href="#join" className="hover:text-sage-700 transition-colors">
            Contact
          </a>
        </div>

        <p className="text-xs text-sage-400">
          &copy; {new Date().getFullYear()} MindNest. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
