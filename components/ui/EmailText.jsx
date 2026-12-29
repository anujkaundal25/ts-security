// Email address that breaks before the "@" when it does not fit on one line
export default function EmailText({ email }) {
  const [name, domain] = email.split("@");

  return (
    <span className="min-w-0 wrap-anywhere">
      {name}
      <wbr />@{domain}
    </span>
  );
}
