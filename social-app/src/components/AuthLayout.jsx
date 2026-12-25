import Logo from "./Logo.jsx";

// Shared layout for the login and signup pages:
// a photo with text on the left, and the form on the right.
function AuthLayout({ image, imageTitle, imageText, children }) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-lg md:grid-cols-2">
        {/* Left side: photo */}
        <div
          className="relative hidden min-h-[460px] bg-cover bg-center md:block"
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="absolute left-6 top-6 rounded-lg bg-white/80 px-2 py-1">
            <Logo />
          </div>
          <div className="absolute bottom-8 left-6 right-6 text-white">
            <h2 className="text-3xl font-bold leading-tight">{imageTitle}</h2>
            <p className="mt-2 text-sm">{imageText}</p>
          </div>
        </div>

        {/* Right side: form */}
        <div className="flex flex-col justify-center gap-4 p-8">{children}</div>
      </div>
    </div>
  );
}

export default AuthLayout;
