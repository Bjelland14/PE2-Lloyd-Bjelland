# Holidaze

Holidaze is an accommodation booking site built with React, TypeScript and Vite, inspired by Stavanger and the west coast of Norway. Customers can browse, search and sort venues, see available dates in a calendar and book a stay. Venue managers can create, edit and delete their own venues and see upcoming bookings. The application uses the Noroff Holidaze API v2.

This is my Project Exam 2 at Noroff.

![Holidaze home page](docs/home.png)

## Live Site

[View live site](https://holidaze-lloyd-bjelland.vercel.app/)

## Features

### All users

- View a list of venues with "Load more"
- Search and sort venues
- Venue page with images, facilities and host
- Calendar with available and booked dates
- Register as a customer or venue manager (stud.noroff.no email)
- Contact form with validation

### Customers

- Log in and log out
- Book a venue and see a confirmation page
- View upcoming bookings on the profile page
- Update avatar

### Venue managers

- Log in and log out
- Create, edit and delete venues
- View upcoming bookings for their venues
- Update avatar

### General

- Loading and error handling
- Form validation with clear error messages
- Responsive design
- Accessibility (labels, page titles, focus styles, screen reader text)

## Built With

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Noroff Holidaze API v2
- Vercel
- Prettier

## Getting Started

Clone the repository:

```
git clone https://github.com/Bjelland14/PE2-Lloyd-Bjelland.git
cd PE2-Lloyd-Bjelland
```

Install the dependencies:

```
npm install
```

Create a file called `.env.local` in the root folder and add your Noroff API key:

```
VITE_API_KEY=your-api-key-here
```

Start the development server:

```
npm run dev
```

## Scripts

```
npm run dev
npm run build
npm run lint
npm run preview
npm run format
npm run format:check
```

## Planning and design

- [Kanban board](https://github.com/users/Bjelland14/projects/14)
- [Roadmap](https://github.com/users/Bjelland14/projects/14/views/4)
- [Figma style guide](https://www.figma.com/design/s6L4LS4EU83PAMMqSX9BQN/PE2?node-id=0-1)
- [Figma design (desktop)](https://www.figma.com/design/s6L4LS4EU83PAMMqSX9BQN/PE2?node-id=59-145)
- [Figma design (mobile)](https://www.figma.com/design/s6L4LS4EU83PAMMqSX9BQN/PE2?node-id=1-3)
- [Figma prototype (desktop)](https://www.figma.com/proto/s6L4LS4EU83PAMMqSX9BQN/PE2?node-id=50-247&starting-point-node-id=4%3A25&page-id=1%3A2&scaling=scale-down&content-scaling=fixed)
- [Figma prototype (mobile)](https://www.figma.com/proto/s6L4LS4EU83PAMMqSX9BQN/PE2?node-id=4-26&starting-point-node-id=4%3A26&page-id=1%3A3&scaling=scale-down&content-scaling=fixed)

On the Kanban board, Backlog and Ready work as "To do", and Testing is used before a task is moved to Done. Estimate is the number of days a task is expected to take.

## Testing

All user stories were tested manually on the live site on 27 November 2026, on desktop and mobile.

### Visitor

| Test                                                    | Result |
| ------------------------------------------------------- | ------ |
| View the list of venues and load more                   | Pass   |
| Search for a venue                                      | Pass   |
| View a venue page by ID                                 | Pass   |
| See booked dates in the calendar                        | Pass   |
| Booking asks the visitor to log in                      | Pass   |
| Protected pages redirect to log in                      | Pass   |
| Register with a non stud.noroff.no email shows an error | Pass   |
| Register as a customer and as a venue manager           | Pass   |

### Customer

| Test                                           | Result |
| ---------------------------------------------- | ------ |
| Log in and log out                             | Pass   |
| Check-out before check-in shows an error       | Pass   |
| Booking already booked dates shows an error    | Pass   |
| Create a booking and see the confirmation page | Pass   |
| View upcoming bookings on the profile          | Pass   |
| Update avatar                                  | Pass   |
| Manage venues page is not available            | Pass   |

### Venue manager

| Test                                        | Result |
| ------------------------------------------- | ------ |
| Log in and log out                          | Pass   |
| Create venue with empty fields shows errors | Pass   |
| Create, edit and delete a venue             | Pass   |
| View upcoming bookings for my venues        | Pass   |
| Cannot book my own venue                    | Pass   |
| Update avatar                               | Pass   |

### General

| Test                                   | Result |
| -------------------------------------- | ------ |
| Responsive on mobile and desktop       | Pass   |
| Keyboard navigation with visible focus | Pass   |

## Validation

### Lighthouse

| Device  | Performance | Accessibility | Best Practices | SEO |
| ------- | ----------- | ------------- | -------------- | --- |
| Desktop | 99          | 100           | 100            | 100 |
| Mobile  | 96          | 100           | 100            | 100 |

- Tested on the home page in an incognito window.
- Best Practices can sometimes drop, because some venue images from Unsplash set a third-party cookie.

### HTML Validator

- The page passes the W3C validator with no errors or warnings.
- When checking the rendered page, the only message is two `<title>` elements. This happens because React 19 adds a page title for each page, in addition to the one in `index.html`.

### WAVE

| Page       | Errors | Contrast errors | AIM score |
| ---------- | ------ | --------------- | --------- |
| Home       | 0      | 0               | 9.8       |
| Venue page | 0      | 0               | 10        |
| Log in     | 0      | 0               | 10        |

- Tested with the WAVE browser extension, so the content loaded by React is included.
- The remaining alerts are redundant links (the logo and "Venues" both go to the home page), and long or repeated alt text on some venue images from other students.

## Notes

- The contact form is a front-end demo. It validates the input and shows a confirmation message, but no message is sent.
- The API key is stored in `.env.local`, which is not committed to GitHub.
- Some venues are test data from other students, and their images may load slowly.

## Resources

- [Noroff API documentation](https://docs.noroff.dev)
- [React documentation](https://react.dev)
- [React Router documentation](https://reactrouter.com)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)

## Credits

Photos from Unsplash:

- Hero image (Preikestolen): Photo by Ivars Utināns
- Login image (Vågen, Stavanger): Photo by Victor Malyushev
- Register image (Lysefjorden): Photo by Victor Malyushev

## AI Usage

See [AI_LOG.md](AI_LOG.md) for more information.

## Author

Lloyd Bjelland
