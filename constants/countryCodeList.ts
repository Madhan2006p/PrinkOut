const countryCodelist = [
    { label: "+91 IN", value: { format: "XXXXX XXXXX", maxLength: 10 } }, // India
    { label: "+1 US", value: { format: "XXX-XXX-XXXX", maxLength: 10 } }, // United States
    { label: "+44 UK", value: { format: "XXXX XXXXXX", maxLength: 10 } }, // United Kingdom
    { label: "+61 AU", value: { format: "XXXX XXX XXX", maxLength: 9 } }, // Australia
    { label: "+1 CA", value: { format: "XXX-XXX-XXXX", maxLength: 10 } }, // Canada
    { label: "+27 ZA", value: { format: "XX XXX XXXX", maxLength: 9 } }, // South Africa
    { label: "+33 FR", value: { format: "X XX XX XX XX", maxLength: 9 } }, // France
    { label: "+49 DE", value: { format: "XXXX XXX XXX", maxLength: 10 } }, // Germany
    { label: "+81 JP", value: { format: "XXX-XXXX-XXXX", maxLength: 11 } }, // Japan
    { label: "+82 KR", value: { format: "XXX-XXXX-XXXX", maxLength: 11 } }, // South Korea
    { label: "+31 NL", value: { format: "XX XXX XX XX", maxLength: 9 } }, // Netherlands
    { label: "+56 CL", value: { format: "XXXX XXX XXX", maxLength: 9 } }, // Chile
    { label: "+52 MX", value: { format: "XXX XXX XXXX", maxLength: 10 } }, // Mexico
    { label: "+63 PH", value: { format: "XXX XXX XXXX", maxLength: 10 } }, // Philippines
    { label: "+90 TR", value: { format: "XXX XXX XXXX", maxLength: 10 } }, // Turkey
    { label: "+971 AE", value: { format: "XXX XXX XXXX", maxLength: 9 } }, // United Arab Emirates
    { label: "+55 BR", value: { format: "(XX) XXXX-XXXX", maxLength: 11 } }, // Brazil
    { label: "+65 SG", value: { format: "XXXX XXXX", maxLength: 8 } }, // Singapore
    { label: "+234 NG", value: { format: "XXX XXX XXXX", maxLength: 10 } }, // Nigeria
];

export default countryCodelist;
