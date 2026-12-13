import { Fragment as e, useCallback as t, useEffect as n, useId as r, useState as i } from "react";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
// jackfi-components/src/Footer.jsx
function c({ html: e }) {
	return e ? /* @__PURE__ */ o("div", {
		dangerouslySetInnerHTML: { __html: e },
		style: { display: "contents" }
	}) : null;
}
function l({ data: t = {} }) {
	let { copyrightClass: n = "", copyrightHtml: r = "", footerClass: i = "", footerMainHtml: a = "", footerSidebarHtml: l = "", newsletterHtml: u = "", showFooter: d = !0, showNewsletter: f = !1 } = t;
	return /* @__PURE__ */ s(e, { children: [
		f ? /* @__PURE__ */ o("div", {
			className: "group",
			id: "newsletter-form",
			children: /* @__PURE__ */ o("div", {
				className: "inner",
				children: /* @__PURE__ */ o(c, { html: u })
			})
		}) : null,
		d ? /* @__PURE__ */ o("div", {
			className: `group ${i}`,
			id: "footer",
			children: /* @__PURE__ */ s("div", {
				className: "inner",
				children: [
					/* @__PURE__ */ o("div", {
						className: "footer-main",
						children: /* @__PURE__ */ o(c, { html: a })
					}),
					l ? /* @__PURE__ */ o("div", {
						className: "footer-sidebar",
						children: /* @__PURE__ */ o(c, { html: l })
					}) : null,
					/* @__PURE__ */ o("div", { className: "clear" })
				]
			})
		}) : null,
		/* @__PURE__ */ o("div", {
			className: `group ${n}`,
			id: "copyright",
			children: /* @__PURE__ */ o("div", {
				className: "inner group",
				children: /* @__PURE__ */ o(c, { html: r })
			})
		})
	] });
}
// jackfi-components/src/MobileDrawer.jsx
function u({ children: e, id: t, open: r, onClose: i, title: c = "MENU" }) {
	return n(() => {
		if (!r) return;
		let e = document.body.style.overflow, t = (e) => {
			e.key === "Escape" && i();
		};
		return document.body.style.overflow = "hidden", document.addEventListener("keydown", t), () => {
			document.body.style.overflow = e, document.removeEventListener("keydown", t);
		};
	}, [r, i]), /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o("button", {
		"aria-label": `Close ${c.toLowerCase()}`,
		className: "jackfi-drawer__backdrop",
		onClick: i,
		tabIndex: r ? 0 : -1,
		type: "button"
	}), /* @__PURE__ */ s("div", {
		"aria-label": c,
		"aria-modal": r ? "true" : void 0,
		className: "jackfi-drawer__panel sommerce-menu__panel",
		id: t,
		role: r ? "dialog" : void 0,
		children: [/* @__PURE__ */ s("div", {
			className: "jackfi-drawer__header",
			children: [/* @__PURE__ */ o("strong", { children: c }), /* @__PURE__ */ o("button", {
				"aria-label": `Close ${c.toLowerCase()}`,
				className: "jackfi-drawer__close",
				onClick: i,
				type: "button",
				children: "×"
			})]
		}), e]
	})] });
}
// jackfi-components/src/MobileNavbar.jsx
function d(e = "") {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes("producator");
}
function f(e = "") {
	return e.replace(/^\s*-\s*/, "");
}
function p({ items: e, closeMenu: t }) {
	let n = e?.length === 1 && e[0].children?.length ? e[0] : null, r = n?.label || "Branduri", i = (n?.children || e || []).filter((e) => e.image);
	return i.length ? /* @__PURE__ */ s("ul", {
		className: "sommerce-menu__list sommerce-menu__producer-grid",
		"data-depth": "1",
		children: [/* @__PURE__ */ o("li", {
			className: "sommerce-menu__producer-heading",
			children: r
		}), i.map((e) => /* @__PURE__ */ o("li", {
			className: "sommerce-menu__item",
			children: /* @__PURE__ */ o("a", {
				"aria-label": e.label,
				className: "sommerce-menu__link",
				href: e.url,
				onClick: t,
				title: e.label,
				children: /* @__PURE__ */ o("img", {
					alt: f(e.label),
					className: "sommerce-menu__brand-logo",
					loading: "lazy",
					src: e.image
				})
			})
		}, e.id ?? `${e.label}-${e.url}`))]
	}) : null;
}
function m({ items: e, closeMenu: t, depth: n = 0, parentUrl: r = "" }) {
	return e?.length ? /* @__PURE__ */ s("ul", {
		className: "sommerce-menu__list",
		"data-depth": n,
		children: [n > 0 && r ? /* @__PURE__ */ o("li", {
			className: "sommerce-menu__view-all",
			children: /* @__PURE__ */ s("a", {
				href: r,
				onClick: t,
				children: ["Vezi toate ", /* @__PURE__ */ o("span", {
					"aria-hidden": "true",
					children: "→"
				})]
			})
		}) : null, e.map((e) => /* @__PURE__ */ o(h, {
			closeMenu: t,
			depth: n,
			item: e
		}, e.id ?? `${n}-${e.label}-${e.url}`))]
	}) : null;
}
function h({ closeMenu: e, depth: t, item: n }) {
	let [r, a] = i(!1), c = !!n.children?.length, l = t === 0 && d(n.label);
	return /* @__PURE__ */ s("li", {
		className: `sommerce-menu__item${n.current ? " is-current" : ""}${c ? " has-children" : ""}${r ? " is-submenu-open" : ""}${l ? " is-producers-menu" : ""}`,
		children: [
			/* @__PURE__ */ o("a", {
				"aria-current": n.current ? "page" : void 0,
				className: "sommerce-menu__link",
				href: n.url,
				onClick: e,
				children: /* @__PURE__ */ o("span", { children: f(n.label) })
			}),
			c ? /* @__PURE__ */ o("button", {
				"aria-expanded": r,
				"aria-label": `${r ? "Collapse" : "Expand"} ${n.label}`,
				className: "sommerce-menu__submenu-toggle",
				onClick: () => a((e) => !e),
				type: "button",
				children: /* @__PURE__ */ o("span", {
					"aria-hidden": "true",
					className: "sommerce-menu__arrow"
				})
			}) : null,
			l ? /* @__PURE__ */ o(p, {
				items: n.children,
				closeMenu: e
			}) : /* @__PURE__ */ o(m, {
				items: n.children,
				closeMenu: e,
				depth: t + 1,
				parentUrl: n.url
			})
		]
	});
}
function g({ items: e, label: n = "Menu" }) {
	let [a, c] = i(!1), l = r(), d = t(() => c(!1), []);
	return /* @__PURE__ */ s("nav", {
		"aria-label": n,
		className: `sommerce-menu${a ? " is-open" : ""}`,
		children: [/* @__PURE__ */ s("button", {
			"aria-controls": l,
			"aria-expanded": a,
			className: "sommerce-menu__toggle",
			onClick: () => c((e) => !e),
			type: "button",
			children: [/* @__PURE__ */ s("span", {
				"aria-hidden": "true",
				className: "sommerce-menu__toggle-icon",
				children: [
					/* @__PURE__ */ o("i", {}),
					/* @__PURE__ */ o("i", {}),
					/* @__PURE__ */ o("i", {})
				]
			}), /* @__PURE__ */ o("span", { children: n })]
		}), /* @__PURE__ */ o(u, {
			id: l,
			onClose: d,
			open: a,
			title: "MENU",
			children: /* @__PURE__ */ o(m, {
				items: e,
				closeMenu: d
			})
		})]
	});
}
// jackfi-components/src/Header.jsx
function _({ data: e = {} }) {
	let { siteName: t = "Jack-fi", homeUrl: n = "/", logoUrl: r = "", description: i = "", utilityItems: a = [], searchAction: c = "/", cart: l = null, menuItems: u = [] } = e;
	return /* @__PURE__ */ o("div", {
		className: "sommerce-header",
		children: /* @__PURE__ */ o("div", {
			className: "sommerce-header__container",
			children: /* @__PURE__ */ s("div", {
				className: "sommerce-header__inner",
				children: [
					/* @__PURE__ */ s("a", {
						className: "sommerce-header__logo",
						href: n,
						title: t,
						children: [r ? /* @__PURE__ */ o("img", {
							alt: `${t} logo`,
							src: r
						}) : /* @__PURE__ */ o("span", { children: t }), i && /* @__PURE__ */ o("small", { children: i })]
					}),
					/* @__PURE__ */ o("nav", {
						"aria-label": "Utility navigation",
						className: "sommerce-header__utility",
						children: a.map((e) => /* @__PURE__ */ s("a", {
							className: e.icon ? `has-icon is-${e.icon}` : "",
							href: e.url,
							children: [
								e.icon === "lock" && /* @__PURE__ */ o("span", {
									"aria-hidden": "true",
									children: "▣"
								}),
								e.icon === "contact" && /* @__PURE__ */ o("span", {
									"aria-hidden": "true",
									children: "✎"
								}),
								e.label
							]
						}, `${e.label}-${e.url}`))
					}),
					/* @__PURE__ */ s("form", {
						action: c,
						className: "sommerce-header__search",
						method: "get",
						role: "search",
						children: [
							/* @__PURE__ */ o("label", {
								className: "screen-reader-text",
								htmlFor: "sommerce-header-search",
								children: "Search"
							}),
							/* @__PURE__ */ o("input", {
								id: "sommerce-header-search",
								name: "s",
								placeholder: "search",
								type: "search"
							}),
							/* @__PURE__ */ o("button", {
								"aria-label": "Submit search",
								type: "submit",
								children: "→"
							})
						]
					}),
					l && /* @__PURE__ */ s("a", {
						className: "sommerce-header__cart",
						href: l.url,
						children: [/* @__PURE__ */ o("span", {
							"aria-hidden": "true",
							className: "sommerce-header__cart-icon",
							children: "🛒"
						}), /* @__PURE__ */ s("span", { children: [
							l.count,
							" ",
							l.count === 1 ? "item" : "items",
							": ",
							l.total
						] })]
					}),
					/* @__PURE__ */ o("div", {
						className: "sommerce-header__menu",
						children: /* @__PURE__ */ o(g, {
							items: u,
							label: "MENU"
						})
					})
				]
			})
		})
	});
}
export { l as Footer, _ as Header, g as Menu, g as MobileNavbar, u as MobileDrawer };
