import { stdin, stdout } from "process";
import { createInterface } from "readline";

class Contact {
  constructor(name, phone) {
    this.name = name;
    this.phone = phone;
  }
}

class Node {
  constructor(contact) {
    this.contact = contact;
    this.next = null;
    this.prev = null;
  }
}

class Dll {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  append(contact) {
    const node = new Node(contact);
    if (!this.head) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      node.prev = this.tail;
      this.tail = node;
    }
  }
  displayForward() {
    let current = this.head;
    while (current) {
      console.log(`${current.contact.name} - ${current.contact.phone}`);
      current = current.next;
    }
  }

  displayBackwards() {
    let current = this.tail;
    while (current) {
      console.log(`${current.contact.name} - ${current.contact.phone}`);
      current = current.prev;
    }
  }

  getAllContacts() {
    const contacts = [];
    let current = this.head;
    while (current) {
      contacts.push(current.contact);
      current = current.next;
    }
    return contacts;
  }
}

class ContactManager {
  constructor() {
    this.list = new Dll();
    this.hashtable = {};
  }
  addContact(name, phone) {
    if (!name.trim()) {
      console.log("name cannot be empty");
      return;
    }
    const contact = new Contact(name, phone);
    this.list.append(contact);
    const key = name.trim().toLowerCase(); // we dont want the Islam and islam to be different
    this.hashtable[key] = contact;
    console.log("contact added");
  }
  viewAllContacts() {
    const all = this.list.getAllContacts();
    if (all.length === 0) {
      console.log("no contacts yet.");
      return;
    }
    console.log(`You have ${all.length} contacts:`);

    for (const contact of all) {
      console.log(`${contact.name} - ${contact.phone}`);
    }
  }
  searchByKeyword(keyword) {
    const all = this.list.getAllContacts();
    const matches = all.filter((c) => containsSubstring(c.name, keyword));
    if (matches.length === 0) {
      console.log("No matches found");
      return;
    }
    for (const c of matches) {
      console.log(`Match found: ${c.name} - ${c.phone}`);
    }
  }
  searchByExactName(name) {
    const key = name.trim().toLowerCase();
    const c = this.hashtable[key];
    if (c) console.log(`Match found: ${c.name} - ${c.phone}`);
    else console.log("No matches found, double check for typos.");
  }
}

function containsSubstring(text, pattern) {
  const t = text.toLowerCase();
  const p = pattern.toLowerCase();

  if (p.length === 0) return true;
  if (p.length > t.length) return false;

  for (let i = 0; i <= t.length - p.length; i++) {
    let j = 0;
    while (j < p.length && t[i + j] === p[j]) j++;
    if (j === p.length) return true;
  }
  return false;
}

const rl = createInterface({
  input: stdin,
  output: stdout,
});

function ask(q) {
  return new Promise((resolve) => rl.question(q, resolve));
}
const manager = new ContactManager();
function printMenu() {
  console.log("\n1. Add Contact");
  console.log("2. Search by Keyword");
  console.log("3. Search by Exact Name");
  console.log("4. View All (Forward)");
  console.log("5. View All (Backward)");
  console.log("6. Exit\n");
}
function exit() {
  console.log("Program is ending...");
  rl.close();
}
async function main() {
  while (true) {
    printMenu();
    const option = Number(await ask("Choose an option: "));
    switch (option) {
      case 1:
        const name = await ask("Enter name: ");
        const phone = await ask("Enter phone: ");
        manager.addContact(name.trim(), phone.trim());
        break;
      case 2:
        const search = await ask("Enter search keyword: ");
        manager.searchByKeyword(search);
        break;
      case 3:
        const searchName = await ask("Enter Exact name: ");
        manager.searchByExactName(searchName);
        break;
      case 4:
        manager.list.displayForward();
        break;
      case 5:
        manager.list.displayBackwards();
        break;
      case 6:
        exit();
        return;
      default:
        console.log("invalid option");
        break;
    }
  }
}
main();
