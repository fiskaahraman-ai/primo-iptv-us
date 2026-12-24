import NextLink from 'next/link';

// next/link without viewport prefetching: keeps the poster image first on slow phones.
export default function Link(props) {
  return <NextLink prefetch={false} {...props} />;
}
