import { useEffect as e, useId as t, useState as n } from "react";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// jackfi-components/src/Menu.jsx
function a(e = "") {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes("producator");
}
function o({ items: e, closeMenu: t }) {
	let n = e?.length === 1 && e[0].children?.length ? e[0] : null, a = n?.label || "Branduri", o = (n?.children || e || []).filter((e) => e.image);
	return o.length ? /* @__PURE__ */ i("ul", {
		className: "sommerce-menu__list sommerce-menu__producer-grid",
		"data-depth": "1",
		children: [/* @__PURE__ */ r("li", {
			className: "sommerce-menu__producer-heading",
			children: a
		}), o.map((e) => /* @__PURE__ */ r("li", {
			className: "sommerce-menu__item",
			children: /* @__PURE__ */ r("a", {
				"aria-label": e.label,
				className: "sommerce-menu__link",
				href: e.url,
				onClick: t,
				title: e.label,
				children: /* @__PURE__ */ r("img", {
					alt: e.label,
					className: "sommerce-menu__brand-logo",
					loading: "lazy",
					src: e.image
				})
			})
		}, e.id))]
	}) : null;
}
function s({ items: e, closeMenu: t, depth: n = 0 }) {
	return e?.length ? /* @__PURE__ */ r("ul", {
		className: "sommerce-menu__list",
		"data-depth": n,
		children: e.map((e) => {
			let c = n === 0 && a(e.label);
			return /* @__PURE__ */ i("li", {
				className: `sommerce-menu__item${e.current ? " is-current" : ""}${e.children?.length ? " has-children" : ""}${c ? " is-producers-menu" : ""}`,
				children: [/* @__PURE__ */ i("a", {
					"aria-current": e.current ? "page" : void 0,
					className: "sommerce-menu__link",
					href: e.url,
					onClick: t,
					children: [/* @__PURE__ */ r("span", { children: e.label }), e.children?.length ? /* @__PURE__ */ r("span", {
						"aria-hidden": "true",
						className: "sommerce-menu__arrow"
					}) : null]
				}), c ? /* @__PURE__ */ r(o, {
					items: e.children,
					closeMenu: t
				}) : /* @__PURE__ */ r(s, {
					items: e.children,
					closeMenu: t,
					depth: n + 1
				})]
			}, e.id);
		})
	}) : null;
}
function c({ items: a, label: o = "Menu" }) {
	let [c, l] = n(!1), u = t();
	return e(() => {
		if (!c) return;
		let e = (e) => {
			e.key === "Escape" && l(!1);
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [c]), /* @__PURE__ */ i("nav", {
		"aria-label": o,
		className: `sommerce-menu${c ? " is-open" : ""}`,
		children: [/* @__PURE__ */ i("button", {
			"aria-controls": u,
			"aria-expanded": c,
			className: "sommerce-menu__toggle",
			onClick: () => l((e) => !e),
			type: "button",
			children: [/* @__PURE__ */ i("span", {
				"aria-hidden": "true",
				className: "sommerce-menu__toggle-icon",
				children: [
					/* @__PURE__ */ r("i", {}),
					/* @__PURE__ */ r("i", {}),
					/* @__PURE__ */ r("i", {})
				]
			}), /* @__PURE__ */ r("span", { children: o })]
		}), /* @__PURE__ */ r("div", {
			className: "sommerce-menu__panel",
			id: u,
			children: /* @__PURE__ */ r(s, {
				items: a,
				closeMenu: () => l(!1)
			})
		})]
	});
}
// jackfi-components/src/Header.jsx
function l({ data: e = {} }) {
	let { siteName: t = "Jack-fi", homeUrl: n = "/", logoUrl: a = "", description: o = "", utilityItems: s = [], searchAction: l = "/", cart: u = null, menuItems: d = [] } = e;
	return /* @__PURE__ */ r("div", {
		className: "sommerce-header",
		children: /* @__PURE__ */ r("div", {
			className: "sommerce-header__container",
			children: /* @__PURE__ */ i("div", {
				className: "sommerce-header__inner",
				children: [
					/* @__PURE__ */ i("a", {
						className: "sommerce-header__logo",
						href: n,
						title: t,
						children: [a ? /* @__PURE__ */ r("img", {
							alt: `${t} logo`,
							src: a
						}) : /* @__PURE__ */ r("span", { children: t }), o && /* @__PURE__ */ r("small", { children: o })]
					}),
					/* @__PURE__ */ r("nav", {
						"aria-label": "Utility navigation",
						className: "sommerce-header__utility",
						children: s.map((e) => /* @__PURE__ */ i("a", {
							className: e.icon ? `has-icon is-${e.icon}` : "",
							href: e.url,
							children: [
								e.icon === "lock" && /* @__PURE__ */ r("span", {
									"aria-hidden": "true",
									children: "▣"
								}),
								e.icon === "contact" && /* @__PURE__ */ r("span", {
									"aria-hidden": "true",
									children: "✎"
								}),
								e.label
							]
						}, `${e.label}-${e.url}`))
					}),
					/* @__PURE__ */ i("form", {
						action: l,
						className: "sommerce-header__search",
						method: "get",
						role: "search",
						children: [
							/* @__PURE__ */ r("label", {
								className: "screen-reader-text",
								htmlFor: "sommerce-header-search",
								children: "Search"
							}),
							/* @__PURE__ */ r("input", {
								id: "sommerce-header-search",
								name: "s",
								placeholder: "search",
								type: "search"
							}),
							/* @__PURE__ */ r("button", {
								"aria-label": "Submit search",
								type: "submit",
								children: "→"
							})
						]
					}),
					u && /* @__PURE__ */ i("a", {
						className: "sommerce-header__cart",
						href: u.url,
						children: [/* @__PURE__ */ r("span", {
							"aria-hidden": "true",
							className: "sommerce-header__cart-icon",
							children: "🛒"
						}), /* @__PURE__ */ i("span", { children: [
							u.count,
							" ",
							u.count === 1 ? "item" : "items",
							": ",
							u.total
						] })]
					}),
					/* @__PURE__ */ r("div", {
						className: "sommerce-header__menu",
						children: /* @__PURE__ */ r(c, {
							items: d,
							label: "MENU"
						})
					})
				]
			})
		})
	});
}
export { l as Header, c as Menu };
