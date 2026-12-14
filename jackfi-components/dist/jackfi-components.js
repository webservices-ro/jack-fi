import { Fragment as e, useCallback as t, useEffect as n, useId as r, useLayoutEffect as i, useRef as a, useState as o } from "react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
// jackfi-components/src/Footer.jsx
function u({ html: e }) {
	return e ? /* @__PURE__ */ c("div", {
		dangerouslySetInnerHTML: { __html: e },
		style: { display: "contents" }
	}) : null;
}
function d({ data: t = {} }) {
	let { copyrightClass: n = "", copyrightHtml: r = "", footerClass: i = "", footerMainHtml: a = "", footerSidebarHtml: o = "", newsletterHtml: s = "", showFooter: d = !0, showNewsletter: f = !1 } = t;
	return /* @__PURE__ */ l(e, { children: [
		f ? /* @__PURE__ */ c("div", {
			className: "group",
			id: "newsletter-form",
			children: /* @__PURE__ */ c("div", {
				className: "inner",
				children: /* @__PURE__ */ c(u, { html: s })
			})
		}) : null,
		d ? /* @__PURE__ */ c("div", {
			className: `group ${i}`,
			id: "footer",
			children: /* @__PURE__ */ l("div", {
				className: "inner",
				children: [
					/* @__PURE__ */ c("div", {
						className: "footer-main",
						children: /* @__PURE__ */ c(u, { html: a })
					}),
					o ? /* @__PURE__ */ c("div", {
						className: "footer-sidebar",
						children: /* @__PURE__ */ c(u, { html: o })
					}) : null,
					/* @__PURE__ */ c("div", { className: "clear" })
				]
			})
		}) : null,
		/* @__PURE__ */ c("div", {
			className: `group ${n}`,
			id: "copyright",
			children: /* @__PURE__ */ c("div", {
				className: "inner group",
				children: /* @__PURE__ */ c(u, { html: r })
			})
		})
	] });
}
// jackfi-components/src/MobileDrawer.jsx
function f({ children: e, id: t, open: r, onClose: i, title: a = "MENU" }) {
	return n(() => {
		if (!r) return;
		let e = document.body.style.overflow, t = (e) => {
			e.key === "Escape" && i();
		};
		return document.body.style.overflow = "hidden", document.addEventListener("keydown", t), () => {
			document.body.style.overflow = e, document.removeEventListener("keydown", t);
		};
	}, [r, i]), /* @__PURE__ */ l(s, { children: [/* @__PURE__ */ c("button", {
		"aria-label": `Close ${a.toLowerCase()}`,
		className: "jackfi-drawer__backdrop",
		onClick: i,
		tabIndex: r ? 0 : -1,
		type: "button"
	}), /* @__PURE__ */ l("div", {
		"aria-label": a,
		"aria-modal": r ? "true" : void 0,
		className: "jackfi-drawer__panel sommerce-menu__panel",
		id: t,
		role: r ? "dialog" : void 0,
		children: [/* @__PURE__ */ l("div", {
			className: "jackfi-drawer__header",
			children: [/* @__PURE__ */ c("strong", { children: a }), /* @__PURE__ */ c("button", {
				"aria-label": `Close ${a.toLowerCase()}`,
				className: "jackfi-drawer__close",
				onClick: i,
				type: "button",
				children: "×"
			})]
		}), e]
	})] });
}
// jackfi-components/src/MobileNavbar.jsx
function p(e = "") {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes("producator");
}
function m(e = "") {
	return e.replace(/^\s*-\s*/, "");
}
function h({ items: e, closeMenu: t }) {
	let n = a(null), r = e?.length === 1 && e[0].children?.length ? e[0] : null, o = r?.label || "Branduri", s = (r?.children || e || []).filter((e) => e.image);
	return i(() => {
		let e = n.current, t = e?.closest(".is-producers-menu");
		if (!e || !t) return;
		let r = () => {
			let n = t.getBoundingClientRect().left;
			e.style.setProperty("--sommerce-producer-center", `${window.innerWidth / 2 - n}px`);
		};
		return r(), window.addEventListener("resize", r), () => window.removeEventListener("resize", r);
	}, []), s.length ? /* @__PURE__ */ l("ul", {
		className: "sommerce-menu__list sommerce-menu__producer-grid",
		"data-depth": "1",
		ref: n,
		children: [/* @__PURE__ */ c("li", {
			className: "sommerce-menu__producer-heading",
			children: o
		}), s.map((e) => /* @__PURE__ */ c("li", {
			className: "sommerce-menu__item",
			children: /* @__PURE__ */ c("a", {
				"aria-label": e.label,
				className: "sommerce-menu__link",
				href: e.url,
				onClick: t,
				title: e.label,
				children: /* @__PURE__ */ c("img", {
					alt: m(e.label),
					className: "sommerce-menu__brand-logo",
					loading: "lazy",
					src: e.image
				})
			})
		}, e.id ?? `${e.label}-${e.url}`))]
	}) : null;
}
function g({ items: e, closeMenu: t, depth: n = 0, parentUrl: r = "" }) {
	return e?.length ? /* @__PURE__ */ l("ul", {
		className: "sommerce-menu__list",
		"data-depth": n,
		children: [n > 0 && r ? /* @__PURE__ */ c("li", {
			className: "sommerce-menu__view-all",
			children: /* @__PURE__ */ l("a", {
				href: r,
				onClick: t,
				children: ["Vezi toate ", /* @__PURE__ */ c("span", {
					"aria-hidden": "true",
					children: "→"
				})]
			})
		}) : null, e.map((e) => /* @__PURE__ */ c(b, {
			closeMenu: t,
			depth: n,
			item: e
		}, e.id ?? `${n}-${e.label}-${e.url}`))]
	}) : null;
}
function _({ closeMenu: e, depth: t, hasChildren: n = !1, item: r }) {
	return /* @__PURE__ */ l("a", {
		"aria-current": r.current ? "page" : void 0,
		className: "sommerce-menu__link",
		href: r.url,
		onClick: e,
		children: [/* @__PURE__ */ c("span", { children: m(r.label) }), n ? /* @__PURE__ */ c("span", {
			"aria-hidden": "true",
			className: `sommerce-menu__arrow sommerce-menu__link-arrow${t > 0 ? " is-sideways" : ""}`
		}) : null]
	});
}
function v({ closeMenu: e, depth: t, item: n }) {
	let [r, i] = o(!1), a = t === 0 && p(n.label);
	return /* @__PURE__ */ l("li", {
		className: `sommerce-menu__item has-children${n.current ? " is-current" : ""}${r ? " is-submenu-open" : ""}${a ? " is-producers-menu" : ""}`,
		children: [
			/* @__PURE__ */ c(_, {
				closeMenu: e,
				depth: t,
				hasChildren: !0,
				item: n
			}),
			/* @__PURE__ */ c("button", {
				"aria-expanded": r,
				"aria-label": `${r ? "Collapse" : "Expand"} ${n.label}`,
				className: "sommerce-menu__submenu-toggle",
				onClick: () => i((e) => !e),
				type: "button",
				children: /* @__PURE__ */ c("span", {
					"aria-hidden": "true",
					className: "sommerce-menu__arrow"
				})
			}),
			a ? /* @__PURE__ */ c(h, {
				items: n.children,
				closeMenu: e
			}) : /* @__PURE__ */ c(g, {
				items: n.children,
				closeMenu: e,
				depth: t + 1,
				parentUrl: n.url
			})
		]
	});
}
function y({ closeMenu: e, depth: t, item: n }) {
	return /* @__PURE__ */ c("li", {
		className: `sommerce-menu__item${n.current ? " is-current" : ""}`,
		children: /* @__PURE__ */ c(_, {
			closeMenu: e,
			depth: t,
			item: n
		})
	});
}
function b(e) {
	return e.item.children?.length ? /* @__PURE__ */ c(v, { ...e }) : /* @__PURE__ */ c(y, { ...e });
}
function x({ items: e, label: n = "Menu" }) {
	let [i, a] = o(!1), s = r(), u = t(() => a(!1), []);
	return /* @__PURE__ */ l("nav", {
		"aria-label": n,
		className: `sommerce-menu${i ? " is-open" : ""}`,
		children: [/* @__PURE__ */ l("button", {
			"aria-controls": s,
			"aria-expanded": i,
			className: "sommerce-menu__toggle",
			onClick: () => a((e) => !e),
			type: "button",
			children: [/* @__PURE__ */ l("span", {
				"aria-hidden": "true",
				className: "sommerce-menu__toggle-icon",
				children: [
					/* @__PURE__ */ c("i", {}),
					/* @__PURE__ */ c("i", {}),
					/* @__PURE__ */ c("i", {})
				]
			}), /* @__PURE__ */ c("span", { children: n })]
		}), /* @__PURE__ */ c(f, {
			id: s,
			onClose: u,
			open: i,
			title: "MENU",
			children: /* @__PURE__ */ c(g, {
				items: e,
				closeMenu: u
			})
		})]
	});
}
// jackfi-components/src/Header.jsx
function S(e) {
	if (e.icon && e.icon !== "lock") return e.icon;
	if (e.icon === "lock") return /login/i.test(e.label) ? "login" : "logout";
	let t = e.label.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
	return t.includes("logout") || t.includes("deconect") ? "logout" : t.includes("login") || t.includes("autentif") ? "login" : t.includes("showroom") ? "showroom" : t.includes("contact") ? "contact" : t.includes("cum cumpar") ? "how-to-buy" : "";
}
function C({ name: e }) {
	return e ? /* @__PURE__ */ c("svg", {
		"aria-hidden": "true",
		className: "sommerce-header__utility-icon",
		fill: "none",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ c("g", {
			stroke: "currentColor",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			strokeWidth: "1.7",
			children: {
				login: /* @__PURE__ */ l(s, { children: [/* @__PURE__ */ c("path", { d: "M10 5V3h8v18h-8v-2" }), /* @__PURE__ */ c("path", { d: "m3 12 4-4m-4 4 4 4m-4-4h11" })] }),
				logout: /* @__PURE__ */ l(s, { children: [/* @__PURE__ */ c("path", { d: "M14 5V3H6v18h8v-2" }), /* @__PURE__ */ c("path", { d: "m21 12-4-4m4 4-4 4m4-4H10" })] }),
				showroom: /* @__PURE__ */ l(s, { children: [
					/* @__PURE__ */ c("path", { d: "M4 10h16l-2-6H6l-2 6Z" }),
					/* @__PURE__ */ c("path", { d: "M5 10v10h14V10M9 20v-6h6v6" }),
					/* @__PURE__ */ c("path", { d: "M4 10c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0" })
				] }),
				contact: /* @__PURE__ */ l(s, { children: [/* @__PURE__ */ c("path", { d: "M3 5h18v14H3z" }), /* @__PURE__ */ c("path", { d: "m3 6 9 7 9-7" })] }),
				"how-to-buy": /* @__PURE__ */ l(s, { children: [
					/* @__PURE__ */ c("path", { d: "M4 5h2l2 10h9l2-7H7" }),
					/* @__PURE__ */ c("circle", {
						cx: "10",
						cy: "19",
						r: "1"
					}),
					/* @__PURE__ */ c("circle", {
						cx: "17",
						cy: "19",
						r: "1"
					}),
					/* @__PURE__ */ c("path", { d: "M14 3a3 3 0 0 1 0 5c-1 .5-1 1-1 2m0 2h.01" })
				] })
			}[e]
		})
	}) : null;
}
function w({ data: e = {} }) {
	let { siteName: t = "Jack-fi", homeUrl: n = "/", logoUrl: r = "", description: i = "", utilityItems: a = [], searchAction: o = "/", cart: s = null, menuItems: u = [] } = e;
	return /* @__PURE__ */ c("div", {
		className: "sommerce-header",
		children: /* @__PURE__ */ c("div", {
			className: "sommerce-header__container",
			children: /* @__PURE__ */ l("div", {
				className: "sommerce-header__inner",
				children: [
					/* @__PURE__ */ l("a", {
						className: "sommerce-header__logo",
						href: n,
						title: t,
						children: [r ? /* @__PURE__ */ c("img", {
							alt: `${t} logo`,
							src: r
						}) : /* @__PURE__ */ c("span", { children: t }), i && /* @__PURE__ */ c("small", { children: i })]
					}),
					/* @__PURE__ */ c("nav", {
						"aria-label": "Utility navigation",
						className: "sommerce-header__utility",
						children: a.map((e) => {
							let t = S(e);
							return /* @__PURE__ */ l("a", {
								className: t ? `has-icon is-${t}` : "",
								href: e.url,
								children: [/* @__PURE__ */ c(C, { name: t }), e.label]
							}, `${e.label}-${e.url}`);
						})
					}),
					/* @__PURE__ */ l("form", {
						action: o,
						className: "sommerce-header__search",
						method: "get",
						role: "search",
						children: [
							/* @__PURE__ */ c("label", {
								className: "screen-reader-text",
								htmlFor: "sommerce-header-search",
								children: "Search"
							}),
							/* @__PURE__ */ c("input", {
								id: "sommerce-header-search",
								name: "s",
								placeholder: "search",
								type: "search"
							}),
							/* @__PURE__ */ c("button", {
								"aria-label": "Submit search",
								type: "submit",
								children: "→"
							})
						]
					}),
					s && /* @__PURE__ */ l("a", {
						className: "sommerce-header__cart",
						href: s.url,
						children: [/* @__PURE__ */ c("span", {
							"aria-hidden": "true",
							className: "sommerce-header__cart-icon",
							children: "🛒"
						}), /* @__PURE__ */ l("span", { children: [
							s.count,
							" ",
							s.count === 1 ? "item" : "items",
							": ",
							s.total
						] })]
					}),
					/* @__PURE__ */ c("div", {
						className: "sommerce-header__menu",
						children: /* @__PURE__ */ c(x, {
							items: u,
							label: "MENU"
						})
					})
				]
			})
		})
	});
}
// jackfi-components/src/ProductCard.jsx
function T({ data: e = {} }) {
	let { image: t = "", imageAlt: n = "", title: r = "", price: i = "", url: a = "#", detailsUrl: o = a, optionsUrl: s = a } = e;
	return /* @__PURE__ */ l("article", {
		className: "jackfi-product-card",
		children: [
			/* @__PURE__ */ c("a", {
				className: "jackfi-product-card__image-link",
				href: a,
				children: t && /* @__PURE__ */ c("img", {
					className: "jackfi-product-card__image",
					src: t,
					alt: n || r
				})
			}),
			/* @__PURE__ */ c("h2", {
				className: "jackfi-product-card__title",
				children: /* @__PURE__ */ c("a", {
					href: a,
					children: r
				})
			}),
			i && /* @__PURE__ */ c("div", {
				className: "jackfi-product-card__price",
				children: i
			}),
			/* @__PURE__ */ l("div", {
				className: "jackfi-product-card__actions",
				children: [/* @__PURE__ */ c("a", {
					className: "jackfi-product-card__details",
					href: o,
					children: "DETALII"
				}), /* @__PURE__ */ c("a", {
					className: "jackfi-product-card__options",
					href: s,
					children: "Selectează opțiunile"
				})]
			})
		]
	});
}
export { d as Footer, w as Header, x as Menu, x as MobileNavbar, f as MobileDrawer, T as ProductCard };
