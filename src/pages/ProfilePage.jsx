function ProfilePage() {
  return (
    <div className="flex h-full flex-col bg-popx-bg">
      <div className="border-b border-black/5 bg-white px-6 py-[18px] shadow-sm">
        <h1 className="text-[17px] text-popx-dark">Account Settings</h1>
      </div>

      <div className="bg-white px-6 pt-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Marry Doe"
              className="h-[76px] w-[76px] rounded-full object-cover"
            />
            <span className="absolute -bottom-0.5 right-0 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-popx-purple ring-2 ring-white">
              <CameraIcon />
            </span>
          </div>
          <div>
            <h2 className="text-[16px] font-normal text-popx-dark">Marry Doe</h2>
            <p className="text-[14px] text-popx-dark">Marry@Gmail.Com</p>
          </div>
        </div>

        <div className="my-5 border-t border-dashed border-gray-300" />

        <p className="text-[14px] leading-[1.6] text-popx-dark">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
          Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <div className="mt-5 border-t border-dashed border-gray-300" />
      </div>

      <div className="flex-1" />
    </div>
  )
}

function CameraIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  )
}

export default ProfilePage
