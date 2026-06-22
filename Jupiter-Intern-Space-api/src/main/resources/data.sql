INSERT INTO users (
    full_name,
    email,
    phone_number,
    password,
    college_name,
    degree,
    department,
    year_of_study,
    internship_domain,
    preferred_mode,
    documents
)
VALUES (
    'Admin User',
    'admin@example.com',
    '9999999999',
    'QWRtaW5AMTIz',
    'Jupiter University',
    'N/A',
    'Administration',
    'N/A',
    'System Management',
    'Offline',
    'N/A'
)
ON CONFLICT (email) DO NOTHING;
