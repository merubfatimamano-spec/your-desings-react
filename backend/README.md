# Backend staff account initialization

Before running `npm run create:staff`, set `STAFF_ACCOUNTS_JSON` to a JSON array with one object for each of `admin`, `store-manager`, `order-manager`, `inventory-manager`, `staff-manager`, and `support`.

Each object requires `role`, `name`, `identifierField`, `identifier`, `email`, `extraField`, `extraValue`, and `password`. The admin object also requires `securityCode`; `phone` is optional. Supply the actual display name and initial credentials through the environment, not source code.

The script hashes passwords and the admin security code. A role is initialized only once: reruns leave existing credentials unchanged. A missing display name on an existing account may be filled from the supplied configuration without changing its credentials. The database enforces one account per role.
