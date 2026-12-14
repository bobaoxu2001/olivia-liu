// The project order also sets the default reading order on the homepage.
export const projects = [
  {
    slug: "nvidia",
    name: "NVIDIA",
    field: "Valuation & scenario analysis",
    context: "Columbia University · Team capstone",
    term: "Fall 2025",
    title: "What happens to NVIDIA’s value if GPU demand slows?",
    summary: "A five-year valuation model with 16 combinations of GPU demand and tariff assumptions.",
    tools: "Discounted cash flow, sensitivity analysis, scenario modeling",
    stats: [["5 years", "Forecast horizon"], ["16", "Scenario combinations"], ["2", "Primary risks"]],
    sections: [
      ["The question", "A slowdown in GPU demand affects units sold. Tariffs can change the cost of selling those units. Our team wanted to see how the two risks could interact, and which assumptions made the biggest difference to enterprise value."],
      ["From assumptions to cash flow", "I linked segment growth, selling prices and operating expenses to free cash flow. I ran the demand and tariff combinations against the same baseline, then varied assumptions about pricing, R&D and selling, general and administrative expenses to isolate their effects."],
      ["Reading the downside", "In the standalone demand stress test, the most severe case put the modeled loss at 29.6% of baseline value. Under the team’s proposed mitigation assumptions, that figure fell to 14.8%. These figures describe one hypothetical demand scenario. The combined demand and tariff cases had separate results."]
    ],
    exhibit: {
      caption: "Modeled loss relative to baseline company value",
      rows: [["Demand stress alone", "29.6%"], ["With assumed mitigation", "14.8%"]]
    },
    note: "Academic analysis using public information. The scenarios illustrate sensitivity to assumptions and do not predict investment returns."
  },
  {
    slug: "global-payments",
    image: "payments",
    name: "Global Payments",
    field: "Enterprise risk",
    context: "Columbia University · Value-Based ERM team project",
    term: "Spring 2025",
    title: "How much could a payment disruption cost?",
    summary: "Comparing fraud, outages and other business risks against a $23.9B valuation baseline.",
    tools: "Discounted cash flow, stress testing, liquidity analysis",
    stats: [["$23.9B", "Baseline model value"], ["20 years", "DCF horizon"], ["15", "Scenarios modeled"]],
    sections: [
      ["The question", "A payment processor can lose money right away through fraud or more gradually when merchants leave after a disruption. How could we compare risks that affect different parts of the business on different timelines?"],
      ["Putting risks on the same scale", "Our team screened ten risks and developed three scenarios each for five of them. I used a 20-year discounted cash flow model to connect changes in payment volume, fees, costs and merchant retention to one baseline value."],
      ["Tracing the effect of an outage", "We modeled a four-hour interruption during peak shopping and a separate two-day delay in settlements. For the first, the key question was how much volume would be lost. For the second, the immediate concern was when merchants would receive their funds. Treating every delayed payment as lost revenue would overstate the impact."]
    ],
    exhibit: {
      caption: "Examples from the scenario model",
      rows: [["Fraud incident", "Direct loss and remediation costs"], ["Service interruption", "Payment volume at risk"], ["Settlement delay", "Timing of cash flows"]]
    },
    note: "This was a classroom exercise based on public information. The incidents are hypothetical and the baseline is a course model estimate."
  },
  {
    slug: "mycelium",
    name: "Mycelium Initiative",
    field: "Business analysis",
    context: "UT Austin · Nonprofit client project",
    term: "Fall 2022",
    title: "How do you know a nonprofit’s website is ready to launch?",
    summary: "Turning a nonprofit’s changing requirements into nine user stories and a client sign-off plan.",
    tools: "Requirements gathering, user stories, functional testing, UAT",
    stats: [["9", "User stories signed off"], ["29", "Functional test cases"], ["212", "Test steps"]],
    sections: [
      ["What the client needed", "The nonprofit wanted visitors to find events, register and make payments. Its team also needed to maintain the site after handoff. Those tasks crossed WordPress, Eventbrite, Google Calendar and PayPal, so a working page was only one part of the review."],
      ["Turning requests into tests", "As the business analyst, I translated client feedback into user stories. I wrote 29 functional test cases with 212 steps, covering the actions to take and the results to check. That gave the developers and the client a shared way to decide whether a feature worked."],
      ["From six stories to nine", "As the team completed the first sprints, we had room for three more stories. We shared demos, testing materials and administrative instructions with the client during review. I supported user acceptance testing, and the client signed off on all nine stories before handoff."]
    ],
    exhibit: {
      caption: "How the scope changed",
      rows: [["Initial plan", "6 user stories"], ["Added during development", "3 user stories"], ["Accepted at handoff", "9 of 9 stories"]]
    },
    note: "Team delivery for a nonprofit client as part of the McCombs School of Business curriculum."
  },
  {
    slug: "bevobnb",
    image: "bevo",
    name: "BevoBnB",
    field: "Data & product analytics",
    context: "UT Austin · Three-person development team",
    term: "Fall 2021",
    title: "Which booking patterns matter to a rental host?",
    summary: "SQL views for rental performance by host and region, paired with feedback from 30 users.",
    tools: "SQL Server, C#, HTML, user research",
    stats: [["4", "Booking metrics"], ["30", "Users surveyed"], ["3", "Team members"]],
    sections: [
      ["The question", "A host with fewer bookings might still earn more per occupied night. Our team built a vacation rental application, and I wanted a way to compare what hosts earned, how often rentals were filled and how far ahead guests booked."],
      ["A consistent view of reservations", "I wrote SQL views for occupancy, average daily rate, cancellation rate and booking lead time. Breaking the results down by host and region let us compare the same measure across individual listings and the wider market."],
      ["What the numbers missed", "Booking records could tell us when a reservation was made or canceled. They could not explain where people got stuck in the interface. I surveyed 30 users, and our team used their feedback to address usability issues in the C# and HTML app."]
    ],
    exhibit: {
      caption: "Four questions for a host",
      rows: [["How often is the rental filled?", "Occupancy rate"], ["What does a booked night earn?", "Average daily rate"], ["How often do guests cancel?", "Cancellation rate"], ["How far ahead do guests book?", "Booking lead time"]]
    },
    note: "Course project built by a team of three. The user survey describes feedback on the student application."
  }
];
