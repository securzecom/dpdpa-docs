---
sidebar_position: 1
---

Using the regexes

The **Detection regex** column contains one PCRE2 pattern per item (`rg -nP`). Most patterns match a data value. For city, diagnosis, messages and search queries, the pattern matches an observed field name together with a quoted JSON or JavaScript value. Matches are candidates: confirm their context and run applicable checksums.

```bash
rg -nP '(?i)(?<![A-Z0-9])[A-Z]{3}P[A-Z]\d{4}[A-Z](?![A-Z0-9])' src/
```

## Curated PII and SPII data items

**49 data items** across **11 categories**; **314 exact field spellings** retained. During our investigation of numerous applications we were able to find and confirm these items; the counts describe this curated list.

### Aadhaar

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 1 | **Aadhaar number**<br/>`AADHAAR_INPUT_DIGITS`, `aadhaar_no`, `AADHAAR_NUMBER`, `aadhaar_number` *and 5 more in the master list* | SPII | The 12-digit identity number assigned to an individual by UIDAI. The pattern finds candidates; validate the checksum before treating a hit as an Aadhaar number. | `(?<!\d)[2-9]\d{3}[ -]?\d{4}[ -]?\d{4}(?!\d)` |
| 2 | **Name linked to Aadhaar**<br/>`aadhaarName` | PII | The individual’s name as recorded for an Aadhaar-linked identity record. | `^\p{L}[\p{L}\p{M}'’.-]{1,30}(?:\s+\p{L}[\p{L}\p{M}'’.-]{1,30}){0,3}$` |
| 3 | **Address linked to Aadhaar**<br/>`aadhaarAddress`, `aadhar_address` | PII | The individual’s residential address in an Aadhaar-linked record. | `(?i)\b[SDWCH]/O\b[^\n]{5,200}?(?<!\d)(?:1[1-9]\|[2-9]\d)\d\s?\d{3}(?!\d)` |
| 4 | **Mobile number linked to Aadhaar**<br/>`aadhaarMobileNumber` | PII | The contact number associated with the individual’s Aadhaar record; the pattern covers Indian mobile formats only. | `(?<![\d+])(?:(?:\+\|00)?91[\s-]?\|0)?[6-9]\d{4}[\s-]?\d{5}(?!\d)` |
| 5 | **Aadhaar photograph**<br/>`aadhaarPhoto`, `aadhar_photo`, `aadharPhoto` | PII | The face photograph associated with an Aadhaar record; inspect image content and storage context. | `(?i)(?:data:image/(?:jpe?g\|png\|webp\|heic\|gif\|svg\+xml);base64,[A-Za-z0-9+/=]{20,}\|(?<![A-Za-z0-9+/])(?:/9j/\|iVBORw0KGgo\|UklGR\|R0lGOD\|PHN2Zy)[A-Za-z0-9+/=]{100,})` |
| 6 | **Aadhaar QR payload**<br/>`aadhaarQR` | SPII | QR payload containing Aadhaar identity information; a field name alone cannot establish which elements are encoded. | `(?i)<PrintLetterBarcodeData\b[^>]*\buid\s*=\s*["\x27]?\d{12}` |
| 7 | **Aadhaar document**<br/>`AadhaarCard` | SPII | A copy of the Aadhaar card that can contain the number, photograph, name and address. | `(?i)\bUIDAI\b\|unique identification authority of india\|आधार\|मेरा आधार\|aadhaar\s+(?:card\|document)\|aadhar\s+(?:card\|document)` |

### PAN

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 8 | **PAN number**<br/>`KEY_PAN_NUMBER`, `KEY_USER_PAN_NUMBER`, `PAN`, `pan` *and 4 more in the master list* | SPII | The individual’s Permanent Account Number used for tax and financial identification. | `(?i)(?<![A-Z0-9])[A-Z]{3}P[A-Z]\d{4}[A-Z](?![A-Z0-9])` |

### ABHA

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 9 | **ABHA address**<br/>`ABHA_ADDRESS`, `abhaAddress` | SPII | A health-account address associated with an individual; confirm the issued address in context. | `(?i)(?<![\w.@-])[a-z0-9][a-z0-9._]{2,30}@abdm(?![\w.@])` |

### Personal identity

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 10 | **Full name**<br/>`FULL_NAME`, `full_name`, `FullName`, `fullName` *and 1 more in the master list* | PII | A person’s complete name, directly identifying when used with an account or record. | `^\p{L}[\p{L}\p{M}'’.-]{1,30}(?:\s+\p{L}[\p{L}\p{M}'’.-]{1,30}){0,3}$` |
| 11 | **Given name**<br/>`FIRST_NAME`, `first_name`, `FirstName`, `firstName` *and 2 more in the master list* | PII | The first or given part of a person’s name. | `(?i)^[a-z][a-z'.-]{1,30}$` |
| 12 | **Family name**<br/>`family_name`, `LAST_NAME`, `last_name`, `LastName` *and 2 more in the master list* | PII | The last, family or surname portion of a person’s name. | `(?i)^[a-z][a-z'.-]{1,30}$` |
| 13 | **Parent or nominee name**<br/>`beneficiary_name`, `NOMINEE_NAME`, `nomineeName` | PII | The name of another identifiable person, such as a parent, nominee or beneficiary. | `^\p{L}[\p{L}\p{M}'’.-]{1,30}(?:\s+\p{L}[\p{L}\p{M}'’.-]{1,30}){0,3}$` |
| 14 | **Username or account handle**<br/>`profileName`, `USER_NAME`, `user_name`, `userName` *and 1 more in the master list* | PII | A public or account-specific handle that identifies a person within a service. | `^@?[A-Za-z0-9](?:[A-Za-z0-9._+-]{1,28}[A-Za-z0-9])?$` |
| 15 | **Date of birth**<br/>`birth_date`, `BIRTHDATE`, `birthDate`, `birthdate` *and 9 more in the master list* | PII | A person’s birth date; generic date regexes cannot distinguish it from other dates. | `(?i)(?<!\d)(?:(?:0?[1-9]\|[12]\d\|3[01])[-/. ](?:0?[1-9]\|1[0-2])[-/. ](?:19\|20)\d{2}\|(?:19\|20)\d{2}-(?:0[1-9]\|1[0-2])-(?:0[1-9]\|[12]\d\|3[01])\|(?:0?[1-9]\|[12]\d\|3[01])[- ]?(?:jan\|feb\|mar\|apr\|may\|jun\|jul\|aug\|sep\|oct\|nov\|dec)[a-z]*[- ,.]*(?:19\|20)\d{2})(?!\d)` |
| 16 | **Gender**<br/>`GENDER`, `gender`, `user_gender` | PII | The gender or sex attribute recorded about an individual. | `(?i)^\s*(?:m\|f\|male\|female\|man\|woman\|transgender(?:\s?(?:man\|woman))?\|trans(?:\s?(?:man\|woman))?\|non[- ]?binary\|other\|others\|prefer not to say)\s*$` |
| 17 | **Person photograph**<br/>`PROFILE_PIC`, `profile_pic`, `profile_picture`, `profilePic` *and 2 more in the master list* | PII | A profile photograph or selfie depicting an identifiable person. It becomes biometric data if processed for unique identification. | `(?i)(?:data:image/(?:jpe?g\|png\|webp\|heic);base64,[A-Za-z0-9+/=]{20,}\|(?<![A-Za-z0-9+/])(?:/9j/\|iVBORw0KGgo\|UklGR)[A-Za-z0-9+/=]{100,})` |

### Contact information

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 18 | **Email address**<br/>`account_info_email`, `contact_email`, `contactEmail`, `CUSTOMER_EMAIL` *and 26 more in the master list* | PII | An address used to contact or identify a person; the pattern finds address-shaped values. | `(?i)(?<![A-Z0-9._%+-])[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}(?![A-Z0-9.-])` |
| 19 | **Mobile or telephone number**<br/>`beneficiary_mobile_number`, `BENEFICIARY_PHONE`, `beneficiary_phone_number`, `contact_number` *and 17 more in the master list* | PII | A person’s telephone number. The pattern finds Indian mobile numbers; other countries and landlines need manual review. | `(?<![\d+])(?:(?:\+\|00)?91[\s-]?\|0)?[6-9]\d{4}[\s-]?\d{5}(?!\d)` |
| 20 | **Street or full postal address**<br/>`address`, `address_full`, `address_line`, `address_line1` *and 20 more in the master list* | PII | A delivery or residence address associated with an individual; inspect structure and context. | `(?i)(?:\b(?:flat\|house\|plot\|door\|shop\|room\|h\.?\s?no\.?\|building\|bldg\|wing)\b\.?\s*(?:no\.?\|#\|-)?\s*[A-Za-z]?\d[\w/-]*\|\b\d{1,4}[A-Za-z]?(?:/[A-Za-z0-9]+)?\s*,?\s+[A-Za-z0-9 .,'/-]{2,60}\b(?:road\|rd\|street\|st\|lane\|marg\|nagar\|colony\|sector\|society\|apartments?\|chowk\|layout\|extension\|cross\|main)\b)` |
| 21 | **Postal code**<br/>`address_pin_code`, `address_postal_code`, `address_zip`, `addressZip` | PII | The postal part of an individual’s address; a six-digit pattern alone would produce many false positives. | `(?<!\d)(?:1[1-9]\|[2-9]\d)\d[ ]?\d{3}(?!\d)` |
| 22 | **City or region**<br/>`address_city`, `address_country`, `address_state`, `addressCity` *and 4 more in the master list* | PII | City, state, district or region when stored as part of a person’s address or profile. | `(?i)(?<![A-Za-z0-9_$])["\x27]?(?:address_country\|addressLocality\|addressCountry\|address_state\|addressRegion\|address_city\|addressState\|addressCity)["\x27]?\s*[:=]\s*(?<q>["\x27])(?<value>(?:\\.\|(?!\k<q>)[^\\\r\n]){1,1000})\k<q>` |

### Payment and banking

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 23 | **Payment card number**<br/>`CARD_NUMBER`, `card_number`, `CardNumber`, `cardNumber` *and 3 more in the master list* | SPII | The primary account number printed on a payment card; validate length and Luhn checksum in context. | `(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)` |
| 24 | **Card security code**<br/>`card_cvv`, `cardCvv`, `CVV`, `cvv` | SPII | CVV or CVC printed on a card; a three or four digit value is not distinctive enough for a standalone regex. | `^\d{3,4}$` |
| 25 | **Bank account number**<br/>`BANK_ACCOUNT_NUMBER`, `bank_account_number`, `bankAccountNo` | SPII | A personal bank account number; formats vary by bank and cannot be reliably isolated by regex alone. | `(?<!\d)\d{9,18}(?!\d)` |
| 26 | **Bank account holder name**<br/>`account_holder_name`, `BANK_ACCOUNT_NAME`, `bankAccountName` | PII | The named holder of a financial account. | `^\p{L}[\p{L}\p{M}'’.-]{1,30}(?:\s+\p{L}[\p{L}\p{M}'’.-]{1,30}){0,3}$` |
| 27 | **UPI payment address**<br/>`arg_payee_upi_id`, `beneficery_upi_id`, `UPI_ID`, `upi_id` *and 3 more in the master list* | SPII | A UPI virtual payment address or UPI ID linked to an individual; confirm the payment handle in context. | `(?i)(?<![\w.@+-])[a-z0-9][a-z0-9._-]{1,48}@[a-z]{2,20}(?![\w.@])` |
| 28 | **Transaction reference**<br/>`payment_id`, `TRANSACTION_ID`, `transaction_id`, `transactionID` *and 3 more in the master list* | PII | A payment or transfer identifier that links to a person’s transaction history. | `(?i)(?<![A-Za-z0-9])(?:trip\|ride\|booking\|bkg\|order\|ord\|txn\|trx\|utr\|pay\|pmt\|ref\|upi\|neft\|imps\|rtgs\|ach)[-_]?(?=[A-Za-z0-9]*\d)[A-Za-z0-9]{6,32}(?![A-Za-z0-9])` |
| 29 | **Income or salary amount**<br/>`annual_income`, `fixed_income`, `income`, `netIncome` | SPII | A recorded income or salary amount attributable to an individual. | `(?i)(?:(?:₹\|\brs\.?\|\binr\|\$\|€\|£\|\busd\b\|\beur\b\|\bgbp\b)\s?(?:\d{1,2}(?:,\d{2})*,\d{3}\|\d{1,3}(?:,\d{3})+\|\d+)(?:\.\d{1,2})?(?:\s?(?:lpa\|lakhs?\|lacs?\|crores?\|cr\|k)\b)?\|\b\d+(?:\.\d+)?\s?(?:lpa\|lakhs? per annum)\b)` |

### Children

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 30 | **Child email address**<br/>`child_login_email` | PII | An email address associated with a child’s account. | `(?i)(?<![A-Z0-9._%+-])[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}(?![A-Z0-9.-])` |
| 31 | **Child date of birth**<br/>`kid_birthday` | PII | A child’s birth date, which also establishes whether child-specific duties apply. | `(?i)(?<!\d)(?:(?:0?[1-9]\|[12]\d\|3[01])[-/. ](?:0?[1-9]\|1[0-2])[-/. ](?:19\|20)\d{2}\|(?:19\|20)\d{2}-(?:0[1-9]\|1[0-2])-(?:0[1-9]\|[12]\d\|3[01])\|(?:0?[1-9]\|[12]\d\|3[01])[- ]?(?:jan\|feb\|mar\|apr\|may\|jun\|jul\|aug\|sep\|oct\|nov\|dec)[a-z]*[- ,.]*(?:19\|20)\d{2})(?!\d)` |

### Health data

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 32 | **Blood glucose result**<br/>`average_blood_glucose`, `avg_glucose`, `blood_glucose`, `blood_glucose_average` *and 3 more in the master list* | SPII | A glucose measurement or result tied to a person; exclude targets, tracking flags and device settings. | `(?i)(?<![\d.])\d{1,3}(?:\.\d{1,2})?\s?(?:mg\s?/\s?dl\|mmol\s?/\s?l)\b` |
| 33 | **Blood pressure result**<br/>`blood_pressure` | SPII | A person’s systolic or diastolic blood-pressure measurement. | `(?i)(?<!\d)(?:[6-9]\d\|1\d{2}\|2\d{2})\s?[/-]\s?(?:4\d\|[5-9]\d\|1[0-4]\d)(?:\s?mm\s?hg)?(?!\d)` |
| 34 | **Heart rate result**<br/>`averageHeartRate`, `avg_heart_rate`, `current_day_resting_heart_rate`, `heart_rate` *and 2 more in the master list* | SPII | A measured heart rate or resting heart rate associated with a person. | `(?i)(?<!\d)(?:[3-9]\d\|1\d{2}\|2[0-4]\d)\s?(?:bpm\|beats?\s?/\s?min(?:ute)?\|beats?\s+per\s+min(?:ute)?)\b` |
| 35 | **Body measurement**<br/>`current_weight`, `height`, `weight` | SPII | A person’s recorded height or weight in metric or imperial units; body-mass index needs manual review. | `(?i)(?<![\d.])\d{1,3}(?:\.\d{1,2})?\s?(?:kgs?\|kilograms?\|lbs?\|pounds?\|cms?\|centimet(?:er\|re)s?\|m\|meters?\|metres?\|ft\|feet\|in(?:ch(?:es)?)?)\b` |
| 36 | **Medical diagnosis or allergy**<br/>`diagnosis` | SPII | A recorded condition, diagnosis or allergy belonging to a patient. | `(?i)(?<![A-Za-z0-9_$])["\x27]?(?:diagnosis)["\x27]?\s*[:=]\s*(?<q>["\x27])(?<value>(?:\\.\|(?!\k<q>)[^\\\r\n]){1,1000})\k<q>` |
| 37 | **Prescription or medication**<br/>`erx_medicines`, `prescription`, `prescriptions` | SPII | Medicines or prescriptions recorded for an identifiable patient. | `(?i)\b\d+(?:\.\d+)?\s?(?:mg\|mcg\|µg\|ml\|iu\|g)\b` |
| 38 | **Sleep result**<br/>`sleep_duration`, `sleep_time` | SPII | Sleep duration or recorded sleep outcome attributed to an individual. | `(?i)(?<![\d:])(?:\d{1,2}\s?(?:h\|hr\|hrs\|hours?)\s?(?:\d{1,2}\s?(?:m\|min\|mins\|minutes?))?\|\d{1,2}:[0-5]\d(?::[0-5]\d)?)(?![\d:])` |

### Location and movement

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 39 | **Latitude**<br/>`address_latitude`, `dropoff_lat`, `GPSLatitude`, `gpsLatitude` *and 5 more in the master list* | PII | The north-south coordinate of a person’s position when attached to their record or trip. | `(?<![\d.])[-+]?(?:[0-8]?\d\.\d{4,}\|90\.0{4,}\|\d{1,2}°\d{1,2}['′]\d{1,2}(?:\.\d+)?[\"″]?[NS]?)(?!\d)` |
| 40 | **Longitude**<br/>`address_longitude`, `dropoff_lng`, `dropoff_long`, `GPSLongitude` *and 5 more in the master list* | PII | The east-west coordinate of a person’s position when attached to their record or trip. | `(?<![\d.])[-+]?(?:1[0-7]\d\.\d{4,}\|[1-9]?\d\.\d{4,}\|180\.0{4,}\|\d{1,3}°\d{1,2}['′]\d{1,2}(?:\.\d+)?[\"″]?[EW]?)(?!\d)` |
| 41 | **Pickup or drop-off location**<br/>`dropoff_location`, `dropoffLocation`, `pickup_location`, `pickupLocation` | PII | A location in an identifiable person’s journey; place labels need contextual review. | `(?<![\d.])[-+]?(?:[0-8]?\d\.\d{4,}\|90\.0{4,})\s*[,;/ ]\s*[-+]?(?:1[0-7]\d\.\d{4,}\|[1-9]?\d\.\d{4,}\|180\.0{4,})(?!\d)` |
| 42 | **Trip identifier**<br/>`active_trip_id`, `ring_trip_id`, `sf_trip_id`, `trip_id` *and 1 more in the master list* | PII | A trip reference that becomes personal when joined to a rider or driver record. | `(?i)(?<![0-9a-f])[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![0-9a-f])` |
| 43 | **Vehicle registration number**<br/>`vehicle_number`, `vehicleNumber` | PII | A registration number that can identify the vehicle owner or driver through linked records. | `(?i)(?<![A-Z0-9])(?:[A-Z]{2}[ -]?\d{1,2}[ -]?[A-Z]{1,3}[ -]?\d{4}\|\d{2}[ -]?BH[ -]?\d{4}[ -]?[A-Z]{1,2})(?![A-Z0-9])` |

### Linked identifiers

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 44 | **User or customer ID**<br/>`account_id`, `AccountId`, `accountId`, `customer_id` *and 16 more in the master list* | PII | An account identifier that singles out a user in the application; treat as personal when linked to the account record. | `(?i)(?:(?<![0-9a-f])[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![0-9a-f])\|(?<!\d)\d{4,20}(?!\d))` |
| 45 | **Device ID**<br/>`advertising_id`, `advertisingId`, `advertisingid`, `af_device_id` *and 12 more in the master list* | PII | A persistent device identifier used to link activity to an individual or account; formats vary across platforms. | `(?i)(?:(?<![0-9a-f])[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![0-9a-f])\|(?<![0-9a-f])[0-9a-f]{16}(?![0-9a-f]))` |
| 46 | **IP address**<br/>`IP_ADDRESS`, `ip_address`, `ip_addresses`, `IPAddress` *and 3 more in the master list* | PII | A network address recorded with a user’s activity. The pattern covers IPv4 and common IPv6 forms; validate compressed or zone-indexed variants manually. | `(?<![\d.])(?:(?:(?:25[0-5]\|2[0-4]\d\|1\d{2}\|[1-9]?\d)\.){3}(?:25[0-5]\|2[0-4]\d\|1\d{2}\|[1-9]?\d)(?!\d\|\.\d)\|(?i)(?:(?:[0-9a-f]{1,4}:){7}[0-9a-f]{1,4}\|(?:[0-9a-f]{1,4}:){1,7}:\|(?:[0-9a-f]{1,4}:){1,6}:[0-9a-f]{1,4}\|(?:[0-9a-f]{1,4}:){1,5}(?::[0-9a-f]{1,4}){1,2}\|(?:[0-9a-f]{1,4}:){1,4}(?::[0-9a-f]{1,4}){1,3}\|(?:[0-9a-f]{1,4}:){1,3}(?::[0-9a-f]{1,4}){1,4}\|(?:[0-9a-f]{1,4}:){1,2}(?::[0-9a-f]{1,4}){1,5}\|[0-9a-f]{1,4}:(?::[0-9a-f]{1,4}){1,6}\|:(?:(?::[0-9a-f]{1,4}){1,7}\|:)))` |
| 47 | **Order or booking ID**<br/>`af_order_id`, `BOOKING_ID`, `booking_id`, `bookingId` *and 7 more in the master list* | PII | A purchase or reservation reference that links to the individual’s order or travel record. | `(?i)(?:(?<![0-9a-f])[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![0-9a-f])\|(?<![A-Za-z0-9])(?:order\|ord\|booking\|bkg\|book)[-_]?[A-Za-z0-9]{4,32}(?![A-Za-z0-9]))` |

### Communications and work

| Sr. No. | Data item and field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 48 | **Personal message content**<br/>`email_body`, `emailBody`, `MESSAGE_CONTENT`, `message_content` *and 1 more in the master list* | PII | The contents of a message sent or received by an identifiable person; inspect text for further sensitive data. | `(?i)(?<![A-Za-z0-9_$])["\x27]?(?:MESSAGE_CONTENT\|message_content\|messageContent\|email_body\|emailBody)["\x27]?\s*[:=]\s*(?<q>["\x27])(?<value>(?:\\.\|(?!\k<q>)[^\\\r\n]){1,1000})\k<q>` |
| 49 | **Personal search query**<br/>`SEARCH_QUERY`, `search_query`, `SearchQuery`, `searchQuery` | PII | A search query recorded with a user or account and potentially revealing their interests. | `(?i)(?<![A-Za-z0-9_$])["\x27]?(?:SEARCH_QUERY\|search_query\|SearchQuery\|searchQuery)["\x27]?\s*[:=]\s*(?<q>["\x27])(?<value>(?:\\.\|(?!\k<q>)[^\\\r\n]){1,1000})\k<q>` |

## Scope and limitations

- This list is an inventory of *field names*, not sample values, gathered during our investigation of numerous applications. Inclusion is based on a specific personal-data meaning in the name and must be checked against the application schema.
- OTPs, passwords, tokens, session identifiers, workflow flags, counters, generic files, app metadata and unverified names are outside this PII list. They may still need security controls.
- Value regexes have false positives and do not validate ownership, context or checksum. Data types without a distinctive value format require manual review.
- Linked identifiers, location, health and communication records are personal data only when associated with an identifiable individual.
