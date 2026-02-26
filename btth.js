let squad = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
  { id: 3, name: "Le Van C", goals: 0, position: "DF" },
  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
  { id: 5, name: "Dang Van E", goals: 0, position: "GK" }
];

function showMenu() {
  return prompt(
`--- FOOTBALL MANAGER PRO ---
1. Xem đội hình
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ
0. Thoát

Bạn chọn:`
  );
}

function showSquad() {
  console.log("=> DANH SÁCH:");
  squad.forEach(player => {
    console.log(`Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`);
  });
}

function addPlayer() {
  let name = prompt("Nhập tên cầu thủ:");
  let goals = Number(prompt("Nhập số bàn thắng:"));
  let position = prompt("Nhập vị trí (FW/MF/DF/GK):");

  let newId = squad.length > 0 ? squad[squad.length - 1].id + 1 : 1;

  squad.push({
    id: newId,
    name,
    goals,
    position
  });

  alert("Đã thêm cầu thủ thành công!");
}

function findPlayer() {
  let id = Number(prompt("Nhập ID cần tìm:"));
  let player = squad.find(p => p.id === id);

  if (player) {
    console.log(player);
  } else {
    alert("Không tìm thấy.");
  }
}

function updateGoals() {
  let id = Number(prompt("Nhập ID cầu thủ vừa ghi bàn:"));
  let player = squad.find(p => p.id === id);

  if (player) {
    player.goals += 1;
    alert(`${player.name} hiện có ${player.goals} bàn thắng.`);
  } else {
    alert("Không tìm thấy cầu thủ.");
  }
}

function deletePlayer() {
  let id = Number(prompt("Nhập ID cầu thủ cần xóa:"));
  let index = squad.findIndex(p => p.id === id);

  if (index !== -1) {
    alert(`Đã xóa ${squad[index].name}`);
    squad.splice(index, 1);
  } else {
    alert("Không tìm thấy cầu thủ.");
  }
}

function main() {
  let choice;

  do {
    choice = showMenu();

    switch (choice) {
      case "1":
        showSquad();
        break;
      case "2":
        addPlayer();
        break;
      case "3":
        findPlayer();
        break;
      case "4":
        updateGoals();
        break;
      case "5":
        deletePlayer();
        break;
      case "0":
        alert("Thoát chương trình.");
        break;
      default:
        alert("Lựa chọn không hợp lệ.");
    }

  } while (choice !== "0");
}

main();