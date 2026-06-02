
'use client';

import React from 'react';

interface JsonLdProps {
  type: 'Organization' | 'EducationalOrganization' | 'LocalBusiness' | 'FAQPage' | 'Course' | 'BreadcrumbList';
  data: any;
}

export function JsonLd({ type, data }: JsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
