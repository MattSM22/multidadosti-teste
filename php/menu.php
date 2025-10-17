	<div class="page-sidebar-wrapper">
	    <div class="page-sidebar navbar-collapse collapse">
	        <!-- BEGIN SIDEBAR MENU -->
	        <ul class="page-sidebar-menu">
	            <li class="sidebar-toggler-wrapper">
	                <!-- BEGIN SIDEBAR TOGGLER BUTTON -->
	                <div class="sidebar-toggler hidden-phone">
	                </div>
	                <!-- BEGIN SIDEBAR TOGGLER BUTTON -->
	            </li>
	            <li class="sidebar-search-wrapper">
	                <!-- BEGIN RESPONSIVE QUICK SEARCH FORM -->
	                <form class="sidebar-search" action="extra_search.html" method="POST">
	                    <div class="form-container">
	                        <div class="input-box">
	                            <a href="javascript:;" class="remove"></a>
	                            <input type="text" placeholder="Search..." />
	                            <input type="button" class="submit" value=" " />
	                        </div>
	                    </div>
	                </form>
	                <!-- END RESPONSIVE QUICK SEARCH FORM -->
	            </li>
	            <li class="start active ">
	                <a href="index.html">
	                    <i class="fa fa-home"></i>
	                    <span class="title">
	                        Dashboard
	                    </span>
	                    <span class="selected">
	                    </span>
	                </a>
	            </li>
	            <?php
                $menu = new stdClass();
                $menu->Cadastros = (object) ['subMenu' => ['Cliente', 'Fornecedor', 'Usuário', 'Produtos', 'Perfil de Acesso'], 'icone' => 'fa fa-file-text'];
                $menu->Relatorios = (object) ['subMenu' => ['Cliente', 'Faturamento', 'Produtos'], 'icone' => 'fa fa-bar-chart-o'];

                foreach ($menu as $titulo => $item) {
                    echo "<li class=''>
                                <a href='javascript:;'>
                                    <i class='$item->icone'></i>
                                    <span class='title'>
                                        $titulo
                                    </span>
                                    <span class='arrow'>
                                    </span>
                                </a>
                            ";
                    if (isset($item->subMenu) && is_array($item->subMenu)) {
                        echo "<ul class='sub-menu'>";
                        foreach ($item->subMenu as $subItem) {
                            echo "<li><a href='#'>$subItem</a></li>";
                        }
                        echo "</ul>";
                    }
                    echo "</li>";
                }

                ?>
	        <!-- END SIDEBAR MENU -->
	    </div>
	</div>