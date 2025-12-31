/**
 * ATI BAT AGENCEMENT - JAVASCRIPT PRODUCTION
 * Version: 1.0
 * Artisan: Jonathan Caillet
 * 
 * Code optimisé pour la production
 */

(function() {
    'use strict';

    // =========================================
    // CONFIGURATION
    // =========================================
    const CONFIG = {
        phone: '06 13 70 38 10',
        phoneLink: 'tel:0613703810',
        email: 'babferrer@icloud.com',
        company: 'ATI BAT Agencement',
        owner: 'Jonathan',
        headerOffset: 100,
        izatisDelay: 8000,
        typingDelay: 1200
    };

    // =========================================
    // INITIALISATION AU CHARGEMENT
    // =========================================
    document.addEventListener('DOMContentLoaded', () => {
        initMobileMenu();
        initSmoothScroll();
        initIzatisAI();
        initLazyLoading();
        console.log(`✅ ${CONFIG.company} v1.0 - Système initialisé`);
    });

    // =========================================
    // 1. MENU MOBILE
    // =========================================
    function initMobileMenu() {
        const btn = document.getElementById('mobile-menu-button');
        const menu = document.getElementById('mobile-menu');
        
        if (!btn || !menu) return;

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = !menu.classList.contains('hidden');
            
            menu.classList.toggle('hidden');
            updateMenuIcon(btn, !isOpen);
        });

        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && !btn.contains(e.target)) {
                if (!menu.classList.contains('hidden')) {
                    menu.classList.add('hidden');
                    updateMenuIcon(btn, false);
                }
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
                menu.classList.add('hidden');
                updateMenuIcon(btn, false);
            }
        });
    }

    function updateMenuIcon(btn, isOpen) {
        const icon = btn.querySelector('i');
        if (!icon) return;
        
        icon.classList.remove(isOpen ? 'fa-bars' : 'fa-times');
        icon.classList.add(isOpen ? 'fa-times' : 'fa-bars');
    }

    // =========================================
    // 2. SCROLL FLUIDE
    // =========================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#' || targetId === '#!') return;
                
                const targetElement = document.querySelector(targetId);
                if (!targetElement) return;

                e.preventDefault();
                
                const offsetPosition = targetElement.getBoundingClientRect().top 
                    + window.pageYOffset 
                    - CONFIG.headerOffset;
        
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                const menu = document.getElementById('mobile-menu');
                if (menu && !menu.classList.contains('hidden')) {
                    menu.classList.add('hidden');
                }
            });
        });
    }

    // =========================================
    // 3. IZATIS AI - ASSISTANT VIRTUEL
    // =========================================
    
    let isChatOpen = false;
    
    const KNOWLEDGE_BASE = [
        {
            keywords: ['urgence', 'urgent', 'vite', 'rapidement', 'effondré', 'cassé', 'problème'],
            response: `🚨 <strong>Urgence détectée !</strong><br>
                N'attendez pas, appelez immédiatement ${CONFIG.owner} :<br>
                <a href="${CONFIG.phoneLink}" class="font-bold text-red-600 text-lg">${CONFIG.phone}</a><br>
                <span class="text-xs text-gray-500">Intervention rapide sur le secteur Nîmes-Montpellier</span>`,
            priority: 10
        },
        {
            keywords: ['prix', 'tarif', 'combien', 'devis', 'coût', 'budget', 'cher', 'coute'],
            response: `💰 Excellente question ! Voici nos tarifs indicatifs :<br><br>
                • <strong>BA13 standard :</strong> 17€/m²<br>
                • <strong>Faux plafond suspendu :</strong> 29€/m²<br>
                • <strong>Cloison + isolation :</strong> 31€/m²<br>
                • <strong>Bandes finition Q4 :</strong> 6€/m²<br><br>
                ${CONFIG.owner} préfère toujours voir sur place avant de chiffrer précisément. 
                <a href="contact.html" class="text-primary font-bold">Demandez un devis gratuit</a> !`
        },
        {
            keywords: ['placo', 'ba13', 'plaque', 'platre', 'cloison', 'doublage'],
            response: `🧱 <strong>Placo & Cloisons ?</strong> Vous êtes au bon endroit !<br><br>
                ${CONFIG.owner} pose tous types de plaques :<br>
                • BA13 standard & hydrofuge<br>
                • Cloisons de distribution<br>
                • Doublages muraux<br>
                • Finitions Q1 à Q4<br><br>
                <strong>20 ans d'expérience</strong> - Qualibat & RGE<br>
                <a href="placo-cloisons.html" class="text-primary font-bold">En savoir plus →</a>`
        },
        {
            keywords: ['isolation', 'isoler', 'thermique', 'phonique', 'laine', 'rge', 'chaleur', 'froid'],
            response: `🌡️ <strong>Isolation thermique ou phonique ?</strong><br><br>
                ${CONFIG.owner} est certifié <strong>RGE</strong>. Il s'occupe de :<br>
                • Isolation laine de verre/roche<br>
                • Isolation polystyrène<br>
                • Correction acoustique<br><br>
                <strong>Éligible aux aides MaPrimeRénov' !</strong><br>
                <a href="isolation.html" class="text-primary font-bold">Voir les solutions →</a>`
        },
        {
            keywords: ['plafond', 'faux plafond', 'suspendu', 'dalle', 'tendu'],
            response: `✨ <strong>Faux plafonds ?</strong><br><br>
                ${CONFIG.owner} réalise tous types de plafonds :<br>
                • Suspendus classiques<br>
                • Dalles acoustiques<br>
                • Design et courbes<br><br>
                <a href="faux-plafonds.html" class="text-primary font-bold">Voir les réalisations →</a>`
        },
        {
            keywords: ['agencement', 'magasin', 'bureau', 'commerce', 'boutique', 'local'],
            response: `🏢 <strong>Agencement professionnel ?</strong><br><br>
                <strong>Spécialité de ${CONFIG.owner} !</strong><br>
                • Magasins & commerces<br>
                • Bureaux & open-space<br>
                • Bâtiments & immeubles<br><br>
                <em>"De l'implantation à la réalisation, un partenariat qui enrichit"</em><br>
                <a href="agencement.html" class="text-primary font-bold">Découvrir →</a>`
        },
        {
            keywords: ['uchaud', 'nimes', 'nîmes', 'lunel', 'montpellier', 'secteur', 'zone', 'où', 'intervient', 'deplacement'],
            response: `📍 <strong>Zone d'intervention :</strong><br><br>
                • <strong>Base :</strong> Uchaud (Gard)<br>
                • Nîmes et environs<br>
                • Lunel et Petite Camargue<br>
                • Jusqu'à Montpellier<br><br>
                <em>Stratégiquement situé entre Nîmes et Montpellier !</em><br>
                <a href="uchaud.html" class="text-primary font-bold">Voir les zones →</a>`
        },
        {
            keywords: ['qualibat', 'rge', 'certif', 'garantie', 'assurance', 'décennale', 'ffb'],
            response: `🏆 <strong>Nos garanties :</strong><br><br>
                ✅ Qualibat<br>
                ✅ RGE (Reconnu Garant Environnement)<br>
                ✅ Membre FFB<br>
                ✅ Assurance décennale AXA<br>
                ✅ 20 ans d'expérience<br>
                ✅ +100 chantiers réalisés<br><br>
                <a href="contact.html" class="text-primary font-bold">Nous contacter →</a>`
        },
        {
            keywords: ['finition', 'bande', 'joint', 'q3', 'q4', 'peinture'],
            response: `🎨 <strong>Finitions de qualité :</strong><br><br>
                ${CONFIG.owner} maîtrise tous les niveaux :<br>
                • <strong>Q1-Q2 :</strong> Carrelage, faïence<br>
                • <strong>Q3 :</strong> Peinture standard<br>
                • <strong>Q4 :</strong> Peinture haut de gamme, laqué<br><br>
                <a href="placo-cloisons.html" class="text-primary font-bold">En savoir plus →</a>`
        },
        {
            keywords: ['particulier', 'professionnel', 'entreprise', 'syndic', 'pro'],
            response: `👥 <strong>Pour tous vos projets :</strong><br><br>
                ${CONFIG.owner} travaille avec :<br>
                • Particuliers (maisons, appartements)<br>
                • Professionnels (bureaux, commerces)<br>
                • Entreprises & promoteurs<br><br>
                <strong>Neuf ou rénovation</strong>, même exigence de qualité !<br>
                <a href="contact.html" class="text-primary font-bold">Discutons de votre projet →</a>`
        }
    ];

    function initIzatisAI() {
        const chat = document.getElementById('izatisChat');
        if (!chat) return;

        if (!sessionStorage.getItem('izatis_shown')) {
            setTimeout(() => {
                if (!isChatOpen) {
                    // On garde juste le bouton visible
                }
            }, CONFIG.izatisDelay);
        }

        document.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && document.activeElement.id === 'izatisInput') {
                window.sendMessage();
            }
        });
    }

    window.toggleIzatis = function() {
        const chat = document.getElementById('izatisChat');
        const messages = document.getElementById('izatisMessages');
        
        if (!chat || !messages) return;

        isChatOpen = !isChatOpen;
        chat.classList.toggle('active');
        sessionStorage.setItem('izatis_shown', 'true');

        if (isChatOpen && messages.children.length === 0) {
            addMessage(
                `Bonjour ! 👋 Je suis <strong>Izatis</strong>, l'assistant virtuel d'ATI BAT Agencement.<br><br>
                Un projet placo ? Isolation ? Agencement ? Dites-moi tout, je vous oriente !`,
                'izatis'
            );
        }
    };

    window.sendMessage = function() {
        const input = document.getElementById('izatisInput');
        if (!input) return;

        const text = input.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        input.value = '';
        
        processMessage(text);
    };

    function processMessage(text) {
        showTyping();
        
        setTimeout(() => {
            hideTyping();
            
            const lowerText = text.toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '');

            let bestMatch = null;
            let bestScore = 0;

            for (const item of KNOWLEDGE_BASE) {
                const score = item.keywords.reduce((acc, keyword) => {
                    const normalizedKeyword = keyword.toLowerCase()
                        .normalize('NFD')
                        .replace(/[\u0300-\u036f]/g, '');
                    return acc + (lowerText.includes(normalizedKeyword) ? 1 : 0);
                }, 0);

                const finalScore = score + (item.priority || 0);

                if (finalScore > bestScore) {
                    bestScore = finalScore;
                    bestMatch = item;
                }
            }

            if (bestMatch && bestScore > 0) {
                addMessage(bestMatch.response, 'izatis');
            } else {
                addMessage(
                    `🤔 Je ne suis pas certain de bien comprendre...<br><br>
                    Pour une réponse précise, le mieux est d'appeler ${CONFIG.owner} directement :<br>
                    <a href="${CONFIG.phoneLink}" class="font-bold text-primary text-lg">${CONFIG.phone}</a><br><br>
                    <span class="text-xs text-gray-500">Ou essayez de reformuler votre question !</span>`,
                    'izatis'
                );
            }
        }, CONFIG.typingDelay);
    }

    function addMessage(html, sender) {
        const container = document.getElementById('izatisMessages');
        if (!container) return;

        const div = document.createElement('div');
        div.className = `flex mb-4 ${sender === 'user' ? 'justify-end' : 'justify-start'}`;
        
        const avatar = sender === 'izatis' 
            ? `<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs mr-2 shrink-0 shadow-sm">I</div>` 
            : '';

        const bubbleClass = sender === 'user' 
            ? 'bg-primary text-white rounded-br-none' 
            : 'bg-gray-100 text-gray-800 rounded-bl-none';

        div.innerHTML = `
            ${avatar}
            <div class="message-bubble p-3 rounded-2xl text-sm max-w-[85%] shadow-sm ${bubbleClass}">
                ${html}
            </div>
        `;
        
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    }

    function showTyping() {
        const container = document.getElementById('izatisMessages');
        if (!container) return;

        const div = document.createElement('div');
        div.id = 'typingIndicator';
        div.className = 'flex justify-start mb-4 items-center';
        div.innerHTML = `
            <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs mr-2">I</div>
            <div class="bg-gray-100 p-3 rounded-2xl rounded-bl-none flex space-x-1">
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
            </div>
        `;
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    }

    function hideTyping() {
        const el = document.getElementById('typingIndicator');
        if (el) el.remove();
    }

    // =========================================
    // 4. LAZY LOADING IMAGES
    // =========================================
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[data-src]');
            
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }

    // =========================================
    // 5. UTILITAIRES EXPOSÉS
    // =========================================
    window.ATIBat = {
        config: CONFIG,
        version: '1.0',
        
        trackEvent: function(category, action, label) {
            if (typeof gtag === 'function') {
                gtag('event', action, {
                    'event_category': category,
                    'event_label': label
                });
            }
            console.log(`📊 Event: ${category} / ${action} / ${label}`);
        }
    };

})();
