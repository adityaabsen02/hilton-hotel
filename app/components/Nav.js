import { logout } from '@/app/login/actions';

export default function Nav({ session }) {
  return (
    <nav>
      <div className="brand">
        HILTON
        <small>HOTEL BOOKING SYSTEM</small>
      </div>
      <div>
        <span>
          <strong>{session.nama}</strong> · <span className={`badge ${session.role}`}>{session.role}</span>
        </span>
        <form action={logout}>
          <button className="danger">Logout</button>
        </form>
      </div>
    </nav>
  );
}
