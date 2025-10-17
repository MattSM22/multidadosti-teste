var handleChangeColorTable = (linkElement) => {
  const card = linkElement.closest(".dashboard-stat");
  const table = document.querySelector(".portlet.box");

  const titleCard = card.querySelector(".desc").innerText;

  const colors = ["grey", "blue", "purple", "green"];

  handleTableData(titleCard.toString());

  colors.forEach((color) => table.classList.remove(color));

  for (const color of colors) {
    if (card.classList.contains(color)) {
      table.classList.add(color);
      break;
    }
  }
};

var handleTableData = (typeData) => {
  if (typeData === "Clientes") {
    $.ajax({
      url: "DataRequest.php",
      method: "GET",
      data: { tipo: "clientes" },
      dataType: "json",
      success: function (resposta) {
        console.log(resposta);
        alteraCabecalho('clientes');
        alteraTabela(resposta, 'clientes');
      },
      error: function (xhr, status, error) {
        console.log("Erro ao buscar dados: ", error);
      },
    });
  } else if (typeData === "Usuário") {
    $.ajax({
      url: "DataRequest.php",
      method: "GET",
      data: { tipo: "usuarios" },
      dataType: "json",
      success: function (resposta) {
        console.log(resposta);
        alteraCabecalho('usuarios');
        alteraTabela(resposta, 'usuarios');
      },
      error: function (xhr, status, error) {
        console.log("Erro ao buscar dados: ", error);
      },
    });
  }
  else if (typeData === "Fornecedores") {
    $.ajax({
      url: "DataRequest.php",
      method: "GET",
      data: { tipo: "fornecedores" },
      dataType: "json",
      success: function (resposta) {
        console.log(resposta);
        alteraCabecalho('fornecedores');
        alteraTabela(resposta, 'fornecedores');
      },
      error: function (xhr, status, error) {
        console.log("Erro ao buscar dados: ", error);
      },
    });
  }
};

var alteraCabecalho = (tipo) => {
  let thead = $("#thead-content");
  thead.empty();
  if (tipo === "clientes") {
    let cabecalho = `
                    <tr>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Endereço</th>
                        <th>Telefone</th>
                        <th>E-mail</th>
                    </tr>
                `;

    thead.append(cabecalho);
  } else if (tipo === "usuarios") {
    let cabecalho = `
                    <tr>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Endereço</th>
                        <th>Telefone</th>
                        <th>Usuário</th>
                    </tr>
                `;

    thead.append(cabecalho);
  } else if (tipo === "fornecedores") {
    let cabecalho = `
                    <tr>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Cidade</th>
                        <th>E-mail</th>
                    </tr>
                `;

    thead.append(cabecalho);
  }
};

var alteraTabela = (dados, tipo) => {
  let tbody = $("#tbody-content");
  tbody.empty();
  if (tipo === "clientes") {
    dados.forEach(function (item) {
      let linha = `
                        <tr>
                            <td>${item.nome}</td>
                            <td>${item.cpf}</td>
                            <td>${item.endereco}</td>
                            <td>${item.telefone}</td>
                            <td>${item.email}</td>
                        </tr>
                    `;

      tbody.append(linha);
    });
  } else if (tipo === "usuarios") {
    dados.forEach(function (item) {
      let linha = `
                        <tr>
                            <td>${item.nome}</td>
                            <td>${item.cpf}</td>
                            <td>${item.endereco}</td>
                            <td>${item.telefone}</td>
                            <td>${item.usuario}</td>
                        </tr>
                    `;

      tbody.append(linha);
    });
  } else if (tipo === "fornecedores") {
    dados.forEach(function (item) {
      let linha = `
                        <tr>
                            <td>${item.nome}</td>
                            <td>${item.cpf}</td>
                            <td>${item.cidade}</td>
                            <td>${item.email}</td>
                        </tr>
                    `;

      tbody.append(linha);
    });
  }
};
