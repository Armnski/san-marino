import { site } from '@/config/site';

export function AddressBlock({ showName = true, className = '' }: { showName?: boolean; className?: string }) {
  const a = site.address;
  return (
    <address className={`not-italic ${className}`}>
      {showName && (
        <>
          {site.name}
          <br />
        </>
      )}
      {a.street}
      <br />
      {a.zip} {a.city}
    </address>
  );
}
