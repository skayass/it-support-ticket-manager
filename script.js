const ticketForm = document.getElementById("ticketForm");
const ticketList = document.getElementById("ticketList");
const totalTickets = document.getElementById("totalTickets");

const tickets = [];

ticketForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.getElementById("ticketTitle").value;
  const description = document.getElementById("description").value;
  const priority = document.getElementById("priority").value;

  const ticket = {
    title: title,
    description: description,
    priority: priority,
    status: "Open",
  };

  tickets.push(ticket);

  const li = document.createElement("li");

  li.textContent = `${ticket.title} - ${ticket.description} - ${ticket.priority} - ${ticket.status}`;

  ticketList.appendChild(li);

  totalTickets.textContent = tickets.length;

  ticketForm.reset();
});
